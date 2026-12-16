#!/bin/bash
# Android SDK platform 35, build-tools 35, Java 21, Eclipse ECJ 3.39.
set -eu
cd "$(dirname "$0")/../.."
: "${ANDROID_JAR:?}" "${TOOLS:?}" "${ECJ:?}" "${SIGN_KEY:?}" "${PASS_FILE:?}" "${OUT:?}"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
src=mobile/android
mkdir "$work/classes"
cp -R "$src/res" "$work/res"
cp dist/icons/app-512.png "$work/res/drawable/flower.png"
"$TOOLS/aapt2" compile --dir "$work/res" -o "$work/res.zip"
"$TOOLS/aapt2" link -I "$ANDROID_JAR" --manifest "$src/AndroidManifest.xml" -o "$work/app.apk" "$work/res.zip"
java -jar "$ECJ" -8 -proc:none -bootclasspath "$ANDROID_JAR:$TOOLS/core-lambda-stubs.jar" -d "$work/classes" "$src/Garden.java" "$src/Lessons.java"
"$TOOLS/d8" --lib "$ANDROID_JAR" --min-api 26 --output "$work" "$work"/classes/vn/bong/garden/*.class
python3 - "$work" <<'PY'
import zipfile,sys,os,hashlib
from pathlib import Path
work=Path(sys.argv[1])
with zipfile.ZipFile(work/'app.apk','a') as z:
 z.write(work/'classes.dex','classes.dex')
 z.write('mobile/android/native.js','assets/web/native.js')
 if os.getenv('FAMILY_CARDS'):
  cards=Path(os.environ['FAMILY_CARDS']).read_bytes()
  assert hashlib.sha256(cards).hexdigest()=='47dc9b179c4904ff28ccd62939e6d05473a8b98588e5e622576f8b7d53587838'
  z.writestr('assets/web/so-vui/cards.zip',cards)
 for p in sorted(Path('dist').rglob('*')):
  if not p.is_file():continue
  path='assets/web/'+p.relative_to('dist').as_posix()
  if p.suffix=='.html':
   z.writestr(path,p.read_text().replace('</head>','<script src="/native.js"></script></head>'))
  else:
   z.write(p,path)
PY
"$TOOLS/zipalign" -f 4 "$work/app.apk" "$work/aligned.apk"
rm "$work/app.apk"
"$TOOLS/apksigner" sign --ks "$SIGN_KEY" --ks-pass "file:$PASS_FILE" --v4-signing-enabled false --out "$OUT" "$work/aligned.apk"
"$TOOLS/apksigner" verify --verbose --print-certs "$OUT"
"$TOOLS/zipalign" -c 4 "$OUT"
"$TOOLS/aapt" dump badging "$OUT" | head -16
