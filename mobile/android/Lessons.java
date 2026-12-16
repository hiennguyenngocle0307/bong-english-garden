package vn.bong.garden;

import android.content.Context;
import android.content.pm.PackageManager;
import android.util.Base64;
import org.json.*;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.security.Signature;
import java.security.cert.CertificateFactory;
import java.util.*;
import java.util.zip.*;

// Deliver only signed web assets. The Android application, native bridge and private
// picture pack stay in the APK. A running lesson keeps its snapshot until next launch.
final class Lessons {
    static final String BASE="https://hiennguyenngocle0307.github.io/bong-english-garden/";
    private final Context ctx;
    private final File library;
    private final long bundled;
    private long version;
    final ZipFile patch;
    private static boolean busy;
    private volatile boolean staged;
    Lessons(Context context) throws Exception {
        ctx=context.getApplicationContext();
        bundled=new JSONObject(text(asset("android-release.json"))).getLong("version");
        library=new File(ctx.getFilesDir(),"lesson-"+bundled+".zip");
        ZipFile file=null;
        version=bundled;
        if(library.isFile()){
            try{
                file=new ZipFile(library);
                long saved=Long.parseLong(file.getComment());
                if(saved<=bundled)throw new IOException();
                version=saved;
            }catch(Exception e){if(file!=null)file.close();file=null;}
        }
        patch=file;
    }
    private static String text(byte[] bytes)throws IOException{return new String(bytes,"UTF-8");}
    private static byte[] read(InputStream input,int limit)throws IOException {
        try(InputStream in=input;ByteArrayOutputStream out=new ByteArrayOutputStream()){
            byte[] b=new byte[16384];int n;
            while((n=in.read(b))!=-1){
                if(out.size()+n>limit)throw new IOException("size");
                out.write(b,0,n);
            }
            return out.toByteArray();
        }
    }
    private byte[] asset(String name)throws IOException{
        return read(ctx.getAssets().open("web/"+name),2000000);
    }
    private static byte[] fetch(String path,int limit)throws IOException{
        HttpURLConnection c=(HttpURLConnection)new URL(BASE+path).openConnection();
        c.setInstanceFollowRedirects(false);c.setConnectTimeout(6000);c.setReadTimeout(12000);
        c.setUseCaches(false);
        try{
            if(c.getResponseCode()!=200)throw new IOException("offline");
            return read(c.getInputStream(),limit);
        }finally{c.disconnect();}
    }
    private static String hash(byte[] bytes)throws Exception{
        StringBuilder s=new StringBuilder();
        for(byte b:MessageDigest.getInstance("SHA-256").digest(bytes)){
            s.append(Character.forDigit((b&255)>>4,16)).append(Character.forDigit(b&15,16));
        }
        return s.toString();
    }
    @SuppressWarnings("deprecation")
    private boolean verified(JSONObject release)throws Exception{
        byte[] certificate=ctx.getPackageManager().getPackageInfo(ctx.getPackageName(),PackageManager.GET_SIGNATURES).signatures[0].toByteArray();
        Signature verifier=Signature.getInstance("SHA256withRSA");
        verifier.initVerify(CertificateFactory.getInstance("X.509").generateCertificate(new ByteArrayInputStream(certificate)));
        String message="bong-lessons-1|"+release.getLong("version")+"|"+release.getString("sha256");
        verifier.update(message.getBytes("UTF-8"));
        return verifier.verify(Base64.decode(release.getString("signature"),Base64.DEFAULT));
    }
    private static void put(ZipOutputStream out,String path,byte[] bytes)throws IOException{
        out.putNextEntry(new ZipEntry("assets/web/"+path));out.write(bytes);out.closeEntry();
    }
    private String refresh()throws Exception{
        JSONObject release=new JSONObject(text(fetch("android-release.json?check="+System.currentTimeMillis(),4096)));
        long next=release.getLong("version");
        if(!verified(release))return "invalid";
        if(next<=version)return "current";
        byte[] index=fetch("offline-index.json?v="+next,2000000);
        if(!hash(index).equals(release.getString("sha256")))return "invalid";
        JSONArray original=new JSONArray(text(asset("offline-index.json"))),items=new JSONArray(text(index));
        Map<String,String> known=new HashMap<>();
        for(int i=0;i<original.length();i++){
            JSONArray row=original.getJSONArray(i);
            known.put(row.getString(0),row.getString(2));
        }
        File tmp=new File(ctx.getFilesDir(),"lessons.tmp");
        try{
            try(ZipOutputStream out=new ZipOutputStream(new BufferedOutputStream(new FileOutputStream(tmp)))){
                out.setComment(Long.toString(next));put(out,"offline-index.json",index);
                int budget=25000000;
                for(int i=0;i<items.length();i++){
                    JSONArray row=items.getJSONArray(i);
                    String name=row.getString(0),sha=row.getString(2);
                    if(sha.equals(known.get(name)))continue;
                    if(!name.matches("[a-zA-Z0-9_./-]+")||name.contains("..")||name.startsWith("/")||
                       name.equals("native.js")||!name.matches(".*\\.(html|js|css|webmanifest|json|svg|jpg|webp|png|mp3|wav|bin|pdf|pptx|txt|md)"))return "invalid";
                    int size=row.getInt(1);
                    if(size<0)return "invalid";
                    if(size>budget)return "large";
                    budget-=size;
                    byte[] bytes=fetch(name+"?bongPack="+sha,size);
                    if(bytes.length!=size||!hash(bytes).startsWith(sha))return "invalid";
                    if(name.endsWith(".html"))bytes=text(bytes).replace("</head>","<script src=\"/native.js\"></script></head>").getBytes("UTF-8");
                    put(out,name,bytes);
                }
            }
            staged=tmp.renameTo(library);
            return staged?"ready":"error";
        }finally{tmp.delete();}
    }
    interface Result {void report(String state);}
    void check(Result result){
        synchronized(Lessons.class){
            if(staged){result.report("ready");return;}
            if(busy){result.report("busy");return;}
            busy=true;
        }
        new Thread(()->{
            String status;
            try{status=refresh();}
            catch(Exception ignored){status="error";}
            finally{synchronized(Lessons.class){busy=false;}}
            result.report(status);
        },"check-lessons").start();
    }
}
