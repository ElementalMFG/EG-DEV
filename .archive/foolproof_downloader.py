import os
import subprocess
import json
import re
import mimetypes

# Configuration
SUPABASE_URL = "http://127.0.0.1:54321"
# THE JWT KEY IS REQUIRED FOR STORAGE
SERVICE_ROLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU"
BUCKET_NAME = "equipment"

# Mapping of items to reliable sources (Preferring Sweetwater/CDN/B&H)
SOURCES = {
    "Midas DL16": [
        "https://media.sweetwater.com/images/items/750/DL16-large.jpg",
        "https://www.fullcompass.com/common/products/lg/238241.jpg"
    ],
    "Behringer S32": [
        "https://media.sweetwater.com/images/items/750/S32-large.jpg",
        "https://www.fullcompass.com/common/products/lg/256741.jpg"
    ],
    "Martin MAC Aura XB": [
        "https://static.bhphoto.com/images/images2500x2500/1445422896_1143878.jpg",
        "https://www.fullcompass.com/common/products/lg/280741.jpg"
    ],
    "Shure wireless": [
        "https://media.sweetwater.com/images/items/750/SLXD24SM58-G58-large.jpg",
        "https://www.thomann.de/pics/bdb/507000/507000_800.jpg"
    ],
    "Void Incubus Sub Triple 21\" subwoofer": [
        "https://voidacoustics.com/wp-content/uploads/2022/05/Incubus-Sub-Front.jpg",
        "https://voidacoustics.com/wp-content/uploads/2020/03/Incubus-Sub-Front.jpg"
    ],
    "Void Hyperfold Quad 15\" subwoofer": [
        "https://voidacoustics.com/wp-content/uploads/2020/03/Hyperfold-Front.jpg"
    ],
    "Void Air Array Loudspeaker": [
        "https://voidacoustics.com/wp-content/uploads/2020/03/Air-Array-Red.jpg"
    ],
    "Void Air Motion Loudspeaker": [
        "https://voidacoustics.com/wp-content/uploads/2020/03/Air-Motion-V2-Red.jpg"
    ],
    "Void Venu 212 V2": [
        "https://voidacoustics.com/wp-content/uploads/2020/03/Venu-212-V2-Black.jpg"
    ]
}

USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"

def download_file(url, target_path):
    print(f"  Trying {url}...")
    try:
        # Use curl with browser-like headers
        cmd = [
            "curl", "-s", "-L", "-k",
            "--connect-timeout", "15",
            "--max-time", "60",
            "-H", f"User-Agent: {USER_AGENT}",
            "-H", "Referer: https://www.google.com/",
            "-o", target_path,
            url
        ]
        result = subprocess.run(cmd, capture_output=True)
        if result.returncode == 0 and os.path.exists(target_path) and os.path.getsize(target_path) > 1000:
            file_cmd = ["file", "--mime-type", "-b", target_path]
            mime_result = subprocess.run(file_cmd, capture_output=True, text=True)
            if "image/" in mime_result.stdout:
                return True
        if os.path.exists(target_path):
            os.remove(target_path)
        return False
    except Exception as e:
        print(f"    Error: {e}")
        return False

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
    if result.returncode == 0:
        if '"error"' in result.stdout:
            print(f"    Upload error: {result.stdout}")
            return None
        return f"{SUPABASE_URL}/storage/v1/object/public/{BUCKET_NAME}/{storage_path}"
    return None

def main():
    print("Starting foolproof image downloader (V3)...")
    os.makedirs("temp_images", exist_ok=True)
    
    # Load existing mapping to append
    try:
        with open("foolproof_image_mapping.json", "r") as f:
            final_mapping = json.load(f)
    except:
        final_mapping = {}
    
    for item_name, urls in SOURCES.items():
        if item_name in final_mapping: continue # Skip already success
        
        print(f"Processing {item_name}...")
        success = False
        safe_name = re.sub(r'[^a-zA-Z0-9]', '_', item_name).lower()
        
        for url in urls:
            ext = "jpg"
            if ".png" in url.lower(): ext = "png"
            elif ".webp" in url.lower(): ext = "webp"
            
            local_file = f"temp_images/{safe_name}.{ext}"
            if download_file(url, local_file):
                print(f"    Downloaded successfully!")
                public_url = upload_to_supabase(local_file, f"{safe_name}.{ext}")
                if public_url:
                    print(f"    Uploaded to Supabase: {public_url}")
                    final_mapping[item_name] = public_url
                    success = True
                    break
        
        if not success:
            print(f"  !!! Could not get image for {item_name}.")

    with open("foolproof_image_mapping.json", "w") as f:
        json.dump(final_mapping, f, indent=2)
    
    print(f"\nTotal items successfully processed in mapping: {len(final_mapping)}")

if __name__ == "__main__":
    main()
