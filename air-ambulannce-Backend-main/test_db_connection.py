
from config import settings
from pymongo import MongoClient
import certifi
import sys

def test_connection():
    print(f"Testing connection to: {settings.MONGODB_URL}")
    try:
        if "mongodb+srv://" in settings.MONGODB_URL:
            client = MongoClient(settings.MONGODB_URL, tlsCAFile=certifi.where())
        else:
            client = MongoClient(settings.MONGODB_URL)
        
        # The ismaster command is cheap and does not require auth.
        client.admin.command('ismaster')
        print("Connection successful!")
        return True
    except Exception as e:
        print(f"Connection failed: {e}")
        return False

if __name__ == "__main__":
    if test_connection():
        sys.exit(0)
    else:
        sys.exit(1)
