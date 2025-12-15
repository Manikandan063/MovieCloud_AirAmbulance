from pymongo import MongoClient
from config import settings
import certifi

class MongoDB:
    client: MongoClient = None

db = MongoDB()

def connect_to_mongo():
    try:
        # Only provide tlsCAFile when using a TLS/Atlas connection (mongodb+srv or tls parameter).
        mongo_url = settings.MONGODB_URL or ""
        use_tls_ca = False
        url_lower = mongo_url.lower()
        if "mongodb+srv://" in url_lower or "tls=true" in url_lower or "ssl=true" in url_lower:
            use_tls_ca = True

        if use_tls_ca:
            db.client = MongoClient(mongo_url, tlsCAFile=certifi.where())
        else:
            # Local/non-TLS connections should not pass tlsCAFile to avoid SSL handshake errors
            db.client = MongoClient(mongo_url)
        # Test the connection
        db.client.admin.command('ping')
        print("Connected to MongoDB successfully!")
        return True
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")
        return False

def close_mongo_connection():
    if db.client:
        db.client.close()
        print("Disconnected from MongoDB")

def get_database():
    return db.client[settings.DATABASE_NAME]

def get_collection(collection_name: str):
    return get_database()[collection_name]