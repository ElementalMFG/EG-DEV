import os
import subprocess
import json
import re
import mimetypes

SUPABASE_URL = "http://127.0.0.1:54321"
SERVICE_ROLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU"
BUCKET_NAME = "equipment"

# Adding alternative reliable sources, often static CDNs for these specific hard-to-scrape items
SOURCES = {
    "Shure wireless": [
        "https://cdn11.bigcommerce.com/s-6p0r7r6/images/stencil/1280x1280/products/1231/3251/SLXD24-SM58__25619.1601053701.jpg"
    ],
    "Void Incubus Sub Triple 21\" subwoofer": [
        "https://mgmaudio.ch/img/cms/VOID/INCUBUS_SUB_SIDE_W.jpg",
        "https://www.prolight.co.uk/images/media/VOID01/VOID01-image1-High.jpg"
    ],
    "Void Hyperfold Quad 15\" subwoofer": [
        "https://mgmaudio.ch/img/cms/VOID/HYPERFOLD_FRONT_W.jpg",
        "https://www.prolight.co.uk/images/media/VOID10/VOID10-image1-High.jpg"
    ],
    "Void Air Array Loudspeaker": [
        "https://mgmaudio.ch/img/cms/VOID/AIR_ARRAY_FRONT_W.jpg",
        "https://www.prolight.co.uk/images/media/VOID05/VOID05-image1-High.jpg"
    ],
    "Void Air Motion Loudspeaker": [
        "https://mgmaudio.ch/img/cms/VOID/AIR_MOTION_FRONT_W.jpg",
        "https://www.prolight.co.uk/images/media/VOID03/VOID03-image1-High.jpg"
    ],
    "Void Venu 212 V2": [
        "https://mgmaudio.ch/img/cms/VOID/VENU_212_V2_FRONT_W.jpg",
        "https://www.prolight.co.uk/images/media/VOID15/VOID15-image1-High.jpg"
    ],
    "Panasonic DW10000U": [
        "https://images.projectorcentral.com/projectors/panasonic_pt-dw10000u.jpg"
    ]
}

USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"

def download_file(url, target_path):
    print(f"  Trying {url}...")
    try:
        cmd = [
            "curl", "-s", "-L", "-k",
            "--connect-timeout", "15",
            "--max-time", "60",
            "-H", f"User-Agent: {USER_AGENT}",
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
    print("Starting foolproof image downloader (V4 - Alternative CDNs)...")
    os.makedirs("temp_images", exist_ok=True)
    
    try:
        with open("foolproof_image_mapping.json", "r") as f:
            final_mapping = json.load(f)
    except:
        final_mapping = {}
    
    for item_name, urls in SOURCES.items():
        if item_name in final_mapping: continue
        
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
