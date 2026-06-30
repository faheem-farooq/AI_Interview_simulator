
import bcrypt
import base64
import hashlib
import hmac
import json
import os
import time
from typing import Any

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "ai-interview-dev-secret")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = 60 * 24 * 7


def hash_password(password: str) -> str:
    
    
    password_bytes = password.encode('utf-8')
    
    salt = bcrypt.gensalt()
    hashed_bytes = bcrypt.hashpw(password_bytes, salt)
    
    return hashed_bytes.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    
    password_bytes = plain_password.encode('utf-8')
    hashed_bytes = hashed_password.encode('utf-8')
    return bcrypt.checkpw(password_bytes, hashed_bytes)


def _b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def create_access_token(data: dict[str, Any], expires_minutes: int = JWT_EXPIRE_MINUTES) -> str:
    header = {"alg": JWT_ALGORITHM, "typ": "JWT"}
    payload = {
        **data,
        "exp": int(time.time()) + expires_minutes * 60,
        "iat": int(time.time()),
    }
    header_segment = _b64url_encode(json.dumps(header, separators=(",", ":")).encode())
    payload_segment = _b64url_encode(json.dumps(payload, separators=(",", ":")).encode())
    signing_input = f"{header_segment}.{payload_segment}".encode()
    signature = hmac.new(JWT_SECRET_KEY.encode(), signing_input, hashlib.sha256).digest()
    signature_segment = _b64url_encode(signature)
    return f"{header_segment}.{payload_segment}.{signature_segment}"
