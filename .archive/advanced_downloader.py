import os
import requests
import json
import re
from bs4 import BeautifulSoup

os.makedirs("apps/web/public/images/equipment", exist_ok=True)

with open("inventory.json", "r") as f:
    all_items = {item["name"] for item in json.load(f)}
try:
    with open("local_image_mapping.json", "r") as f:
        mapped_items = set(json.load(f).keys())
except FileNotFoundError:
    mapped_items = set()
missing_items = sorted(list(all_items - mapped_items))

SEARCH_ENGINES = {
    "google": "https://www.google.com/search?tbm=isch&q=",
    "bing": "https://www.bing.com/images/search?q="
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36"
}

def get_image_urls_google(soup):
    image_urls = []
    for img_tag in soup.find_all("img", class_="DS1iW"):
        if img_tag.has_attr('src'):
            src = img_tag['src']
            if src.startswith('data:image'):
                continue
            image_urls.append(src)
    return image_urls

def get_image_urls_bing(soup):
    image_urls = []
    for a_tag in soup.find_all("a", class_="iusc"):
        if a_tag.has_attr('m'):
            m_attr = a_tag['m']
            try:
                m_json = json.loads(m_attr)
                if 'murl' in m_json:
                    image_urls.append(m_json['murl'])
            except json.JSONDecodeError:
                continue
    return image_urls

def download_image(url, file_path):
    try:
        response = requests.get(url, headers=HEADERS, timeout=15, stream=True)
        if response.status_code == 200:
            with open(file_path, "wb") as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            # Verify it's a valid image
            if os.path.getsize(file_path) > 1000:
                return True
            else:
                os.remove(file_path)
    except Exception as e:
        print(f"      - Error downloading {url}: {e}")
    return False

def main():
    print("Starting Advanced Image Scraper (V2)...")
    local_image_map = {}
    try:
        with open("local_image_mapping.json", "r") as f:
            local_image_map = json.load(f)
    except FileNotFoundError:
        pass
        
    for item in missing_items:
        if item in local_image_map:
            print(f"Skipping '{item}', already mapped.")
            continue
            
        print(f"Searching for '{item}'...")
        query = f"{item} official product high resolution"
        
        found_image = False
        for engine, url in SEARCH_ENGINES.items():
            if found_image: break
            try:
                response = requests.get(f"{url}{query}", headers=HEADERS, timeout=15)
                if response.status_code == 200:
                    soup = BeautifulSoup(response.text, 'html.parser')
                    image_urls = []
                    if engine == 'google':
                        image_urls = get_image_urls_google(soup)
                    elif engine == 'bing':
                        image_urls = get_image_urls_bing(soup)

                    print(f"  Found {len(image_urls)} potential images on {engine}.")
                    
                    for img_url in image_urls:
                        safe_name = re.sub(r'[^a-zA-Z0-9]', '_', item).lower()
                        ext = 'jpg'
                        if '.png' in img_url: ext = 'png'
                        
                        file_path = f"apps/web/public/images/equipment/{safe_name}.{ext}"
                        if download_image(img_url, file_path):
                            public_path = f"/images/equipment/{safe_name}.{ext}"
                            local_image_map[item] = public_path
                            print(f"  Success! Downloaded and mapped '{item}' to {public_path}")
                            found_image = True
                            break
            except Exception as e:
                print(f"  Error searching on {engine}: {e}")

    with open("local_image_mapping.json", "w") as f:
        json.dump(local_image_map, f, indent=2)
    print("Image search complete. Mapping file updated.")

if __name__ == "__main__":
    main()
