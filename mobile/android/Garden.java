package vn.bong.garden;

import android.Manifest;
import android.app.*;
import android.os.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import android.speech.tts.*;
import android.util.Base64;
import org.json.JSONObject;
import java.io.*;
import java.util.*;
import java.util.zip.*;
import java.util.regex.*;

public final class Garden extends Activity {
    static final String ORIGIN="https://appassets.androidplatform.net";
    static final int PICK=21, SAVE=22, MIC=23;
    WebView web;
    ZipFile apk;
    Lessons lessons;
    ZipFile source(String name){
        if(name!=null && lessons!=null && lessons.patch!=null && lessons.patch.getEntry(name)!=null)return lessons.patch;
        return apk;
    }
    ValueCallback<Uri[]> picker;
    PermissionRequest microphone;
    byte[] pending;
    String asset;
    TextToSpeech voice;
    boolean ready;

    private static boolean local(Uri uri) {
        return "https".equals(uri.getScheme()) && "appassets.androidplatform.net".equals(uri.getAuthority());
    }
    private static String path(Uri uri) {
        String p=uri.getPath();
        if(p==null || !p.startsWith("/") || p.contains("..") || p.contains("\\") || p.indexOf(0)>=0) return null;
        return "assets/web"+p+(p.endsWith("/")?"index.html":"");
    }
    private static String mime(String name){
        String ext=name.substring(name.lastIndexOf('.')+1).toLowerCase(Locale.ROOT);
        switch(ext){
            case "js":return "text/javascript";
            case "json":return "application/json";
            case "webmanifest":return "application/manifest+json";
            case "svg":return "image/svg+xml";
            case "webp":return "image/webp";
            case "mp3":return "audio/mpeg";
            case "pptx":return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
            case "bin":return "application/octet-stream";
            default:
                String type=MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                return type==null?"application/octet-stream":type;
        }
    }
    private static WebResourceResponse error(int code){
        return new WebResourceResponse("text/plain","UTF-8",code,"Unavailable",null,new ByteArrayInputStream(new byte[0]));
    }
    private WebResourceResponse serve(WebResourceRequest req){
        Uri u=req.getUrl();
        if(!local(u)){
            // Only an optional parent-configured HTTPS API can leave the offline WebView.
            if("https".equals(u.getScheme()) && "api.openai.com".equals(u.getAuthority()) && !req.isForMainFrame())return null;
            return error(403);
        }
        String name=path(u);
        ZipEntry file=name==null?null:source(name).getEntry(name);
        if(file==null||file.isDirectory())return error(404);
        long size=file.getSize(),start=0,end=size-1;
        String range=null;
        for(Map.Entry<String,String> h:req.getRequestHeaders().entrySet())
            if("Range".equalsIgnoreCase(h.getKey()))range=h.getValue();
        try{
            Map<String,String> headers=new HashMap<>();
            headers.put("Accept-Ranges","bytes");
            headers.put("Cache-Control","no-store");
            if(range!=null){
                Matcher match=Pattern.compile("bytes=(\\d*)-(\\d*)").matcher(range);
                if(!match.matches())return error(416);
                if(match.group(1).isEmpty())start=Math.max(0,size-Long.parseLong(match.group(2)));
                else {
                    start=Long.parseLong(match.group(1));
                    if(!match.group(2).isEmpty())end=Math.min(end,Long.parseLong(match.group(2)));
                }
                if(start>end)return error(416);
                headers.put("Content-Range","bytes "+start+"-"+end+"/"+size);
            }
            final long length=end-start+1;
            headers.put("Content-Length",Long.toString(length));
            InputStream data=source(name).getInputStream(file);
            while(start>0){
                long skipped=data.skip(start);
                if(skipped<=0){data.close();return error(416);}
                start-=skipped;
            }
            InputStream part=new FilterInputStream(data){
                long left=length;
                public int read()throws IOException{if(left<=0)return -1;left--;return super.read();}
                public int read(byte[] b,int off,int len)throws IOException{
                    if(left<=0)return -1;
                    int n=super.read(b,off,(int)Math.min(left,len));
                    if(n>0)left-=n;
                    return n;
                }
            };
            return new WebResourceResponse(mime(name),null,range==null?200:206,range==null?"OK":"Partial Content",headers,part);
        }catch(Exception e){return error(416);}
    }

    void message(String s){Toast.makeText(this,s,Toast.LENGTH_LONG).show();}
    void save(String title,String url){
        if(pending!=null||asset!=null)return;
        try{
            Uri uri=Uri.parse(url);
            if(local(uri)){
                String file=path(uri);
                if(file==null||source(file).getEntry(file)==null)return;
                asset=file;
                if(title.isEmpty())title=uri.getLastPathSegment();
            }else if(url.startsWith("data:") && url.contains(";base64,") && url.length()<40000000){
                pending=Base64.decode(url.substring(url.indexOf(',')+1),Base64.DEFAULT);
            }else return;
            if(title==null||title.isEmpty())title="Bong";
            title=title.replace('/','_');
            startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType(mime(title)).putExtra(Intent.EXTRA_TITLE,title),SAVE);
        }catch(Exception e){asset=null;pending=null;message("Không mở được trình lưu tệp.");}
    }
    @Override protected void onActivityResult(int id,int result,Intent data){
        super.onActivityResult(id,result,data);
        if(id==PICK&&picker!=null){
            ValueCallback<Uri[]> target=picker;picker=null;
            Uri[] uris=WebChromeClient.FileChooserParams.parseResult(result,data);
            if(uris!=null)for(Uri u:uris)if(!"content".equals(u.getScheme())){uris=null;break;}
            target.onReceiveValue(uris);
        }
        if(id==SAVE){
            final String file=asset;final byte[] bytes=pending;
            pending=null;asset=null;
            if(result!=RESULT_OK||data==null||data.getData()==null)return;
            final Uri target=data.getData();
            if(!"content".equals(target.getScheme()))return;
            new Thread(()->{
                try(InputStream in=file==null?new ByteArrayInputStream(bytes):source(file).getInputStream(source(file).getEntry(file));
                    OutputStream out=getContentResolver().openOutputStream(target,"wt")){
                    byte[] b=new byte[32768];int n;
                    while((n=in.read(b))!=-1)out.write(b,0,n);
                }catch(Exception ex){runOnUiThread(()->message("Chưa lưu được tệp. Mẹ thử lại nhé."));}
            }).start();
        }
    }
    @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grant){
        super.onRequestPermissionsResult(code,permissions,grant);
        if(code==MIC && microphone!=null){
            if(grant.length>0&&grant[0]==PackageManager.PERMISSION_GRANTED)microphone.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else microphone.deny();
            microphone=null;
        }
    }
    void signal(String id,String event){
        if(id==null || !id.matches("[0-9]+"))return;
        runOnUiThread(()->{if(web!=null)web.evaluateJavascript("window.bongSpeech?.("+id+",'"+event+"')",null);});
    }
    void speak(String data){
        try{
            JSONObject o=new JSONObject(data);
            String id=String.valueOf(o.getInt("id"));
            if(!ready||voice.setLanguage(Locale.forLanguageTag(o.optString("lang","en-US")))<0){
                signal(id,"error");return;
            }
            voice.setPitch((float)o.optDouble("pitch",1));
            voice.setSpeechRate((float)o.optDouble("rate",1));
            if(voice.speak(o.getString("text"),TextToSpeech.QUEUE_ADD,null,id)==TextToSpeech.ERROR)signal(id,"error");
        }catch(Exception ignored){}
    }
    @Override protected void onCreate(Bundle state){
        super.onCreate(state);
        try{apk=new ZipFile(getApplicationInfo().sourceDir);}catch(IOException e){finish();return;}
        voice=new TextToSpeech(this,status->ready=status==TextToSpeech.SUCCESS);
        voice.setOnUtteranceProgressListener(new UtteranceProgressListener(){
            public void onStart(String id){signal(id,"start");}
            public void onDone(String id){signal(id,"end");}
            public void onError(String id){signal(id,"error");}
        });
        web=new WebView(this);
        android.widget.FrameLayout frame=new android.widget.FrameLayout(this);
        frame.addView(web);
        setContentView(frame);
        if(Build.VERSION.SDK_INT>=35){
            frame.setOnApplyWindowInsetsListener((v,insets)->{
                android.graphics.Insets p=insets.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                v.setPadding(p.left,p.top,p.right,p.bottom);return WindowInsets.CONSUMED;
            });
            frame.requestApplyInsets();
        }
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){return serve(request);}
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest r){
                Uri u=r.getUrl();
                if(local(u)){
                    String name=path(u);
                    if(name==null)return true;
                    if(name.matches(".*\\.(pdf|pptx|bin)$")){save("",u.toString());return true;}
                    return false;
                }
                if(r.isForMainFrame() && "https".equals(u.getScheme()))
                    new AlertDialog.Builder(Garden.this).setMessage("Mở "+u.getHost()+" trong trình duyệt bên ngoài?")
                    .setNegativeButton("Ở lại",null).setPositiveButton("Mở",(d,i)->{
                        try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception e){message("Không mở được liên kết.");}
                    }).show();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> callback,FileChooserParams params){
                if(picker!=null)picker.onReceiveValue(null);
                picker=callback;
                try{startActivityForResult(params.createIntent(),PICK);}
                catch(Exception e){picker=null;callback.onReceiveValue(null);}
                return true;
            }
            @Override public void onPermissionRequest(PermissionRequest request){
                if(!local(request.getOrigin())||microphone!=null||!Arrays.asList(request.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)){
                    request.deny();return;
                }
                if(checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED)
                    request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                else {microphone=request;requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},MIC);}
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request){if(microphone==request)microphone=null;}
            @Override public boolean onJsPrompt(WebView v,String url,String msg,String value,JsPromptResult result){
                if(!local(Uri.parse(url))||!msg.startsWith("bong:"))return false;
                result.confirm("");
                if(msg.startsWith("bong:save:"))save(msg.substring(10),value);
                else if(msg.equals("bong:update"))v.post(()->checkLessons(true));
                else if(msg.equals("bong:apply")&&readyToApply)v.post(()->recreate());
                else if(msg.equals("bong:speak"))speak(value);
                else if(msg.equals("bong:quiet"))voice.stop();
                return true;
            }
        });
        web.setDownloadListener((url,ua,cd,type,size)->save("",url));
        try{
            lessons=new Lessons(this);
            checkLessons(false);
        }catch(Exception ignored){}
        web.loadUrl(ORIGIN+"/");
    }
    @Override public void onBackPressed(){
        if(web.canGoBack())web.goBack();else super.onBackPressed();
    }
    @Override protected void onPause(){if(web!=null)web.onPause();if(voice!=null)voice.stop();super.onPause();}
    private long lastCheck;
    private boolean readyToApply;
    private void checkLessons(boolean manual){
        if(lessons==null)return;
        lastCheck=System.currentTimeMillis();
        lessons.check(state->runOnUiThread(()->{
            if(web==null||isFinishing()||isDestroyed())return;
            if("ready".equals(state)){
                readyToApply=true;
                if(!manual)message("Bài mới đã sẵn sàng. Mở lại ứng dụng để dùng.");
            }
            if(manual||readyToApply)web.evaluateJavascript("window.bongUpdateStatus && window.bongUpdateStatus('"+state+"')",null);
        }));
    }
    @Override protected void onResume(){super.onResume();
        if(!readyToApply && System.currentTimeMillis()-lastCheck>300000)checkLessons(false);
        if(web!=null)web.onResume();}
    @Override protected void onDestroy(){
        if(web!=null){web.destroy();web=null;}
        if(voice!=null)voice.shutdown();
        try{if(lessons!=null&&lessons.patch!=null)lessons.patch.close();if(apk!=null)apk.close();}catch(IOException ignored){}
        super.onDestroy();
    }
}
