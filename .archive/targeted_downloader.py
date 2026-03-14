import os
import requests
import json
import re

os.makedirs("apps/web/public/images/equipment", exist_ok=True)

# This dictionary will be expanded as we find more images
IMAGE_SOURCES = {
    "Global Truss 3.5' segment": "https://www.fullcompass.com/common/products/lg/211445.jpg",
    "Void Air Array Loudspeaker": "https://mgmaudio.ch/img/cms/VOID/AIR_ARRAY_FRONT_W.jpg",
    "Midas C32 rack": "https://www.sweetwater.com/images/items/750/M32RLive-large.jpg",
    "Pioneer CDJ 2000 NXS2": "https://www.sweetwater.com/images/items/750/CDJ2000NXS2-large.jpg",
    "44' domeguys w/ cover": "https://domeguys.com/wp-content/uploads/2019/05/44ft-Dome-Structure.jpg",
    "Tomcat 10' black segment": "https://www.fullcompass.com/common/products/lg/144669.jpg",
    "Void Stasys Xair Dual 18\" subwoofer": "https://www.leisuretec.co.uk/media/catalog/product/v/o/voisxairbr_1.jpg"
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"
}

def download_images():
    print("Starting targeted image download...")
    
    try:
        with open("local_image_mapping.json", "r") as f:
            local_image_map = json.load(f)
    except FileNotFoundError:
        local_image_map = {}

    for name, url in IMAGE_SOURCES.items():
        if name in local_image_map:
            print(f"  Skipping '{name}', already mapped.")
            continue
        try:
            response = requests.get(url, headers=HEADERS, timeout=20, stream=True)
            if response.status_code == 200:
                safe_name = re.sub(r'[^a-zA-Z0-9]', '_', name).lower()
                
                content_type = response.headers.get('content-type')
                ext = 'jpg'
                if content_type and 'png' in content_type: ext = 'png'
                
                file_path = f"apps/web/public/images/equipment/{safe_name}.{ext}"
                with open(file_path, "wb") as f:
                    for chunk in response.iter_content(chunk_size=8192):
                        f.write(chunk)
                
                public_path = f"/images/equipment/{safe_name}.{ext}"
                local_image_map[name] = public_path
                print(f"  Success: Downloaded '{name}' to {public_path}")
            else:
                print(f"  Failed to download '{name}': Status {response.status_code}")
        except Exception as e:
            print(f"  Error downloading '{name}': {e}")
            
    with open("local_image_mapping.json", "w") as f:
        json.dump(local_image_map, f, indent=2)
    
    print("\nUpdated local image mapping.")

if __name__ == "__main__":
    download_images()
