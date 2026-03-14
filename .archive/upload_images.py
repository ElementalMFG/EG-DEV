import os
import requests
import json
import mimetypes
import re

# Configuration
SUPABASE_URL = "http://127.0.0.1:54321"
SERVICE_ROLE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
BUCKET_NAME = "equipment"

# Mapping precise names to Thomann/Reliable URLs
# Thomann URLs follow a pattern: https://www.thomann.de/pics/bdb/PRODUCTID/IMAGEID_800.jpg
# But searching for direct image assets is better.
EQUIPMENT_IMAGES = {
    "Void Incubus Sub Triple 21\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2022/05/Incubus-Sub-Front.jpg",
    "Void Hyperfold Quad 15\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2020/03/Hyperfold-Front.jpg",
    "Midas M32": "https://images.clothes.com/images/products/1/midas-m32-live-digital-console-for-live-and-studio-with-32-midas-microphone-preamplifiers-1.jpg",
    "Pioneer CDJ 3000": "https://www.pioneerdj.com/-/media/pioneerdj/products/player/cdj-3000/black/cdj-3000-main.png",
    "Midas DL32": "https://images.clothes.com/images/products/1/midas-dl32-32-input-16-output-stage-box-with-32-midas-mic-preamps-1.jpg",
    "Shure wireless": "https://p.shure.com/product_images/main_images/slx-d-digital-wireless-system.png",
    "Chauvet Rogue R2 Spot": "https://www.chauvetprofessional.com/wp-content/uploads/2015/01/Rogue_R2_Spot_front_web.jpg",
    "Martin MAC Aura": "https://www.martin.com/resource/mac-aura-front.jpg",
    "Void Venu 212 V2": "https://voidacoustics.com/wp-content/uploads/2020/03/Venu-212-V2-Black.jpg",
    "Behringer x32 rack": "https://images.clothes.com/images/products/1/behringer-x32-rack-40-input-25-bus-digital-rack-mixer-with-16-programmable-midas-preamps-1.jpg"
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
}

def upload_to_supabase(file_path, storage_path):
    # Using curl for more reliability with the secret key
    safe_key = SERVICE_ROLE_KEY
    url = f"{SUPABASE_URL}/storage/v1/object/{BUCKET_NAME}/{storage_path}"
    
    mime_type, _ = mimetypes.guess_type(file_path)
    if not mime_type:
        mime_type = "application/octet-stream"

    cmd = f"curl -X POST '{url}' -H 'Authorization: Bearer {safe_key}' -H 'Content-Type: {mime_type}' --data-binary '@{file_path}'"
    exit_code = os.system(cmd)
    
    if exit_code == 0:
        return f"{SUPABASE_URL}/storage/v1/object/public/{BUCKET_NAME}/{storage_path}"
    else:
        print(f"Error uploading {file_path}")
        return None

def process_images():
    print("Processing images...")
    results = {}
    
    if not os.path.exists("temp_images"):
        os.makedirs("temp_images")
        
    for name, url in EQUIPMENT_IMAGES.items():
        print(f"Handling {name}...")
        try:
            # Download with spoofed User-Agent
            response = requests.get(url, headers=HEADERS, timeout=15, stream=True)
            if response.status_code == 200:
                ext = "jpg"
                if "png" in url.lower(): ext = "png"
                if "webp" in url.lower(): ext = "webp"
                
                safe_name = re.sub(r'[^a-zA-Z0-9]', '_', name).lower()
                temp_file = f"temp_images/{safe_name}.{ext}"
                
                with open(temp_file, "wb") as f:
                    for chunk in response.iter_content(chunk_size=8192):
                        f.write(chunk)
                
                # Upload to Supabase
                public_url = upload_to_supabase(temp_file, f"{safe_name}.{ext}")
                if public_url:
                    results[name] = public_url
                    print(f"  Success: {public_url}")
            else:
                print(f"  Failed to download: {response.status_code}")
        except Exception as e:
            print(f"  Error: {e}")
            
    with open("image_mapping.json", "w") as f:
        json.dump(results, f, indent=2)

if __name__ == "__main__":
    process_images()
