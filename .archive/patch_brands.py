import json
import re

with open('inventory.json', 'r') as f:
    inventory = json.load(f)

brands = ["Void", "Pioneer", "Midas", "Behringer", "Sennheiser", "Shure", "Yamaha", "Audix", "Chauvet", "Martin", "ADJ", "Grand MA", "Avolites", "Panasonic", "Epson", "Da-Lite", "Blackmagic", "QSC", "JBL", "EV", "Robe", "Clay Paky", "Allen & Heath", "Motion Labs", "Global Truss", "Tomcat", "ProX"]

for item in inventory:
    item_name = item['name']
    found_brand = None
    for b in brands:
        if b.lower() in item_name.lower():
            found_brand = b
            break
    if found_brand:
        item['brand'] = found_brand

# Now generate an SQL update script
sql = ""
for item in inventory:
    if 'brand' in item:
        name_escaped = item['name'].replace("'", "''")
        brand_escaped = item['brand'].replace("'", "''")
        sql += f"UPDATE equipment SET brand = '{brand_escaped}' WHERE name = '{name_escaped}';\n"

with open('update_brands.sql', 'w') as f:
    f.write(sql)
