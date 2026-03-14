import json
import time
from duckduckgo_search import DDGS

with open('inventory.json', 'r') as f:
    inventory = json.load(f)

ddgs = DDGS()

for item in inventory:
    query = item['name'] + " " + item['category'] + " high quality product photo"
    try:
        results = list(ddgs.images(query, max_results=1))
        if results:
            item['image_url'] = results[0]['image']
        else:
            item['image_url'] = "https://placehold.co/600x400/1a1a1a/00ffcc?text=" + item['name'].replace(' ', '+')
    except Exception as e:
        print(f"Failed for {item['name']}: {e}")
        item['image_url'] = "https://placehold.co/600x400/1a1a1a/00ffcc?text=" + item['name'].replace(' ', '+')
    time.sleep(1) # Be nice to DDG API

with open('inventory_with_images.json', 'w') as f:
    json.dump(inventory, f, indent=2)
