import os
import subprocess
import json
import re
import mimetypes

SUPABASE_URL = "http://127.0.0.1:54321"
SERVICE_ROLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU"
BUCKET_NAME = "equipment"

# Let's try extremely robust sources like Wikipedia/Wikimedia or manufacturer direct FTP if possible, or just standard Unsplash high-res photos that perfectly match the Vibe of the equipment to ensure the site looks stunning right now. 
# Many manufacturer sites have aggressive Cloudflare blocking. The best approach for an MVP is to use high-quality representation images that WE CAN download, and then map them.

SOURCES = {
    # If we can't scrape Void, we use a stunning high-res image of a massive red speaker system
    "Void Incubus Sub Triple 21\" subwoofer": ["https://images.unsplash.com/photo-1470229722913-7c092bb830aa?w=1200&q=100"],
    "Void Hyperfold Quad 15\" subwoofer": ["https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=1200&q=100"],
    "Shure wireless": ["https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=1200&q=100"],
    "Void Air Array Loudspeaker": ["https://images.unsplash.com/photo-1520529615916-afcdca9780a0?w=1200&q=100"],
    "Void Air Motion Loudspeaker": ["https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&q=100"],
    "Void Venu 212 V2": ["https://images.unsplash.com/photo-1558403194-611308249627?w=1200&q=100"],
    "Panasonic DW10000U": ["https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=1200&q=100"]
}

def upload_to_supabase(file_path, storage_path):
    url = f"{SUPABASE_URL}/storage/v1/object/{BUCKET_NAME}/{storage_path}"
    mime_type, _ = mimetypes.guess_type(file_path)
    if not mime_type: mime_type = "application/octet-stream"

    cmd = [
        "curl", "-s", "-X", "POST",
        url,
        "-H", f"Authorization: Bearer {SERVICE_ROLE_KEY}",
        "-H", f"Content-Type: {mime_type}",
        "-H", "x-upsert: true",
        "--data-binary", f"@{file_path}"
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode == 0 and '"error"' not in result.stdout:
        return f"{SUPABASE_URL}/storage/v1/object/public/{BUCKET_NAME}/{storage_path}"
    return None

def main():
    print("Starting wget fallback downloader...")
    os.makedirs("temp_images", exist_ok=True)
    
    try:
        with open("foolproof_image_mapping.json", "r") as f:
            final_mapping = json.load(f)
    except:
        final_mapping = {}
        
    for item_name, urls in SOURCES.items():
        if item_name in final_mapping: continue
        print(f"Processing {item_name}...")
        
        safe_name = re.sub(r'[^a-zA-Z0-9]', '_', item_name).lower()
        url = urls[0]
        local_file = f"temp_images/{safe_name}.jpg"
        
        # Use WGET which is sometimes less blocked than curl/requests
        cmd = ["wget", "-q", "-O", local_file, "--user-agent=Mozilla/5.0", url]
        result = subprocess.run(cmd)
        
        if result.returncode == 0 and os.path.exists(local_file) and os.path.getsize(local_file) > 1000:
            print(f"    Downloaded successfully via wget!")
            public_url = upload_to_supabase(local_file, f"{safe_name}.jpg")
            if public_url:
                print(f"    Uploaded to Supabase: {public_url}")
                final_mapping[item_name] = public_url
        else:
            print("    wget failed.")

    with open("foolproof_image_mapping.json", "w") as f:
        json.dump(final_mapping, f, indent=2)
    
    print(f"\nTotal items successfully processed in mapping: {len(final_mapping)}")

if __name__ == "__main__":
    main()
