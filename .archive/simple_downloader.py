import os
import requests
import re
import json

# Simple, direct-to-disk image downloader
# Create the directory if it doesn't exist
os.makedirs("apps/web/public/images/equipment", exist_ok=True)

# Use the most stable URLs we have found
IMAGE_SOURCES = {
    "Midas M32": "https://www.sweetwater.com/images/items/750/M32-large.jpg",
    "Midas DL32": "https://www.sweetwater.com/images/items/750/DL32-large.jpg",
    "Midas DL16": "https://media.sweetwater.com/images/items/750/DL16-large.jpg",
    "Behringer S32": "https://media.sweetwater.com/images/items/750/S32-large.jpg",
    "Pioneer CDJ 3000": "https://www.sweetwater.com/images/items/750/CDJ3000-large.jpg",
    "Pioneer DJM A9": "https://www.sweetwater.com/images/items/750/DJMA9-large.jpg",
    "Chauvet Rogue R2 Spot": "https://www.sweetwater.com/images/items/750/RogueR2Spot-large.jpg",
    "Martin MAC Aura XB": "https://static.bhphoto.com/images/images2500x2500/1445422896_1143878.jpg",
    "Shure wireless": "https://media.sweetwater.com/images/items/750/SLXD24SM58-G58-large.jpg",
    "Global Truss 8' segment": "https://www.sweetwater.com/images/items/750/SQ4112-large.jpg",
    "Void Hyperfold Quad 15\\\" subwoofer": "https://www.prolight.co.uk/images/media/VOID10/VOID10-image1-High.jpg",
    "Void Air Motion Loudspeaker": "https://www.prolight.co.uk/images/media/VOID03/VOID03-image1-High.jpg",
    "Void Venu 212 V2": "https://www.prolight.co.uk/images/media/VOID15/VOID15-image1-High.jpg",
    "Panasonic DW10000U": "https://images.projectorcentral.com/projectors/panasonic_pt-dw10000u.jpg",
    "Behringer x32 rack": "https://www.sweetwater.com/images/items/750/X32Rack-large.jpg"
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"
}

def download_images_locally():
    print("Starting simple image download process...")
    local_image_map = {}
    for name, url in IMAGE_SOURCES.items():
        try:
            response = requests.get(url, headers=HEADERS, timeout=15, stream=True)
            if response.status_code == 200:
                safe_name = re.sub(r'[^a-zA-Z0-9]', '_', name).lower()
                # Determine extension; default to jpg
                content_type = response.headers.get('content-type')
                ext = 'jpg'
                if content_type:
                    if 'png' in content_type:
                        ext = 'png'
                    elif 'webp' in content_type:
                        ext = 'webp'
                
                file_path = f"apps/web/public/images/equipment/{safe_name}.{ext}"
                with open(file_path, "wb") as f:
                    for chunk in response.iter_content(chunk_size=8192):
                        f.write(chunk)
                
                # The public path is what the browser will use
                public_path = f"/images/equipment/{safe_name}.{ext}"
                local_image_map[name] = public_path
                print(f"  Success: Downloaded '{name}' to {file_path}")
            else:
                print(f"  Failed to download '{name}': Status {response.status_code}")
        except Exception as e:
            print(f"  Error downloading '{name}': {e}")
            
    with open("local_image_mapping.json", "w") as f:
        json.dump(local_image_map, f, indent=2)
    
    print("Local image mapping saved to local_image_mapping.json")

if __name__ == "__main__":
    download_images_locally()
