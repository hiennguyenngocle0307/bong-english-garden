#!/bin/bash
# Run before publishing dist. The private key stays on the signing computer.
set -eu
cd "$(dirname "$0")/.."
export SIGN_KEY="${SIGN_KEY:-$HOME/.local/share/bong/garden.p12}"
export PASS_FILE="${PASS_FILE:-$HOME/.local/share/bong/key-pass}"
if [ ! -r "$SIGN_KEY" ] || [ ! -r "$PASS_FILE" ]; then
  echo "Thiếu khóa ký Android hoặc tệp mật khẩu. Chạy trên máy ký đã thiết lập." >&2
  exit 1
fi
python3 build_mobile_library.py
python3 mobile/android/sign.py
node verify_phone_app.mjs
