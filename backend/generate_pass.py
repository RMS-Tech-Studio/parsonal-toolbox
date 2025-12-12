from passlib.context import CryptContext

pwd = CryptContext(schemes=["argon2"])
print(pwd.hash("RMS-tb.002410"))