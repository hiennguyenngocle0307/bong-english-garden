"""Sign the hash of the public lesson index with the app signing key (never copied to dist)."""
import base64
import hashlib
import json
import os
import time
from pathlib import Path
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes

root=Path(__file__).resolve().parents[2]/"dist"
key,cert,_=pkcs12.load_key_and_certificates(
    Path(os.environ["SIGN_KEY"]).read_bytes(),Path(os.environ["PASS_FILE"]).read_bytes().strip())
index=(root/"offline-index.json").read_bytes()
prev=root/"android-release.json"
version=max(int(time.time()),json.loads(prev.read_text())["version"]+1 if prev.exists() else 1)
release={"version":version,"sha256":hashlib.sha256(index).hexdigest()}
message=f"bong-lessons-1|{release['version']}|{release['sha256']}".encode()
signed=key.sign(message,padding.PKCS1v15(),hashes.SHA256())
cert.public_key().verify(signed,message,padding.PKCS1v15(),hashes.SHA256())
release["signature"]=base64.b64encode(signed).decode()
(root/"android-release.json").write_text(json.dumps(release)+"\n")
print("Signed lesson release",release["version"])
