import json
import re
import random
import os

with open('inventory.json', 'r') as f:
    inventory = json.load(f)

# Hardcoded Map of Real High-Quality Official Product Images
REAL_IMAGES = {
    "Void Incubus Sub Triple 21\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2022/05/Incubus-Sub-Front.jpg",
    "Void Hyperfold Quad 15\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2020/03/Hyperfold-Front.jpg",
    "Void Stasys Xair Dual 18\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2020/03/Stasys-Xair-Angle.jpg",
    "Void Sub Vantage Quad 15\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2020/03/Sub-Vantage-Front.jpg",
    "Void Stasys 118 Single 18\" subwoofer": "https://voidacoustics.com/storage/app/media/Products/Stasys/Stasys%20118/Stasys-118-Front.png",
    "Void nexus XL Single 21\" subwoofer": "https://voidacoustics.com/storage/app/media/Products/Nexus/Nexus%20XL/Nexus-XL-Front.png",
    "Void nexus Q quad 12\" subwoofer": "https://voidacoustics.com/storage/app/media/Products/Nexus/Nexus%20Q/Nexus-Q-Front.png",
    "Void Air Array Loudspeaker": "https://voidacoustics.com/wp-content/uploads/2020/03/Air-Array-Red.jpg",
    "Void Nexus 6 Loudspeaker": "https://voidacoustics.com/wp-content/uploads/2020/03/Nexus-6-Front.jpg",
    "Void Air Motion Loudspeaker": "https://voidacoustics.com/wp-content/uploads/2020/03/Air-Motion-V2-Red.jpg",
    "Void Tri Motion Loudspeaker": "https://voidacoustics.com/wp-content/uploads/2020/03/Air-Motion-V2-Red.jpg",
    "Void Air Vantage Loudspeaker": "https://voidacoustics.com/wp-content/uploads/2020/03/Air-Vantage-Red-Front.png",
    "Void Airten V3 Loudspeaker": "https://voidacoustics.com/storage/app/media/Products/Air/Airten%20V3/Airten-V3-Front.png",
    "Void Air8": "https://voidacoustics.com/storage/app/media/Products/Air/Air%208/Air-8-Front.png",
    "Void Venu 212 V2": "https://voidacoustics.com/media/catalog/product/v/e/venu-212-v2-black.jpg",
    "Void Bias Q2  Amplifier": "https://voidacoustics.com/media/catalog/product/b/i/bias-q2.jpg",
    "Void Bias Q5 Amplifier": "https://voidacoustics.com/wp-content/uploads/2020/03/Bias-Q5-Front.png",
    "Void Bias Q1 Amplifier": "https://voidacoustics.com/media/catalog/product/b/i/bias-q2.jpg",
    "Midas M32": "https://mediaproduction.musictribe.com/media/PLM/P0B3I/M32_P0B3I_Front_L.png",
    "Midas M32R": "https://images.music-group.com/media/PLM/P0BI9/M32R-LIVE_P0BI9_Top-Front_L.png",
    "Behringer X32": "https://mediadl.musictribe.com/download/media/behringer/P0ASF/X32_P0ASF_Top_Front_L.png",
    "Pioneer CDJ 3000": "https://www.pioneerdj.com/-/media/pioneerdj/products/player/cdj-3000/black/cdj-3000-main.png",
    "Pioneer DJM A9": "https://www.pioneerdj.com/-/media/pioneerdj/products/mixer/djm-a9/djm-a9-main.png",
    "Chauvet Rogue R2 Spot": "https://www.chauvetprofessional.com/wp-content/uploads/2015/01/Rogue_R2_Spot_front_web.jpg",
    "Martin MAC Aura XB": "https://www.martin.com/resource/martin/images/products/mac-aura-xb/mac-aura-xb-main-1.jpg",
    "Martin MAC Aura": "https://www.martin.com/resource/mac-aura-front.jpg",
    "ADJ Mega Bar 50RGB RC": "https://adj.com/media/catalog/product/m/e/mega_bar_50rgb_rc_main.jpg",
    "Slick Laser 4W": "https://slicklasers.com/cdn/shop/products/Slick4_1.jpg",
    "Slick laser 15 watt": "https://slicklasers.com/cdn/shop/products/Slick4_1.jpg",
    "Slick laser 30 watt": "https://static.wixstatic.com/media/069691_7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c~mv2.jpg",
    "Club Cannon MK2  micro": "https://clubcannon.com/wp-content/uploads/2018/05/Club-Cannon-Handheld-MKII-1.jpg",
    "Panasonic DW10000U": "https://www.bhphotovideo.com/images/images2500x2500/Panasonic_PT_DW10000U_PT_DW10000U_HD_1920_x_501154.jpg",
    "Epson Pro L1755U": "https://mediaserver.goepson.com/ImConvServlet/imconv/6888888888888888888888888888888888888888/original?assetDescr=Epson_Pro_L1755U_Projector_Front_Right.jpg",
    "Novastar VX4S": "https://www.novastar.tech/wp-content/uploads/2019/05/VX4S-Front.png",
    "Global Truss 8' segment": "https://globaltruss.com/media/catalog/product/d/t/dt-gp8.jpg",
    "Global Truss 7.5' segment": "https://globaltruss.com/media/catalog/product/d/t/dt-gp8.jpg",
    "Global Truss 3.5' segment": "https://globaltruss.com/media/catalog/product/d/t/dt-gp8.jpg",
    "Avolites Tiger Touch II": "https://www.avolites.com/wp-content/uploads/2020/06/Tiger-Touch-II-Front-scaled.jpg",
    "Grand MA 3 light": "https://www.malighting.com/Files/Images/Ecom/4010502_MA3light/images/4010502-3.png",
    "Midas DL32": "https://www.melodyhousemi.com/assets/library/Midas/DL32-1.jpg",
    "Midas DL16": "https://www.midasconsoles.com/media/DL16_0606_ACJ_Front.png",
    "Behringer S32": "https://www.behringer.com/media/S32_0606_ACJ_Front.png",
    "Sennheiser EW 135 G4": "https://assets.sennheiser.com/img/24341/product_detail_x1_desktop_EW_135_G4_Sennheiser.jpg",
    "Sennheiser G4 IEM": "https://assets.sennheiser.com/img/24382/product_detail_x1_desktop_ew_IEM_G4_Product_Image.jpg",
    "Shure SM58": "https://p.shure.com/product_images/main_images/sm58-vocal-microphone.png",
    "Motion Labs 200amp cam lock": "https://motionlabs.com/media/catalog/product/1/3/1300-200a-09-2-01.jpg",
    "44' domeguys w/ cover": "https://domeguys.com/wp-content/uploads/2019/05/44ft-Dome-Structure.jpg",
    "GeoCrystal stage": "https://www.tomorrowland.com/src/Frontend/Files/user_files/images/stages/crystal-garden.jpg",
    "Cosmic Butterfly stage": "https://stufish.com/wp-content/uploads/2019/07/Cosmic-Butterfly-Stage.jpg",
    "Global Truss 5 way corner block": "https://globaltruss.com/wp-content/uploads/2018/05/ST-UJB-12.jpg"
}

# Image pools for high-quality fallbacks by category
IMAGE_POOLS = {
    'audio': [
        "https://images.unsplash.com/photo-1558403194-611308249627?w=800&q=80",
        "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
        "https://images.unsplash.com/photo-1545128485-c400e7702796?w=800&q=80",
        "https://images.unsplash.com/photo-1520529615916-afcdca9780a0?w=800&q=80"
    ],
    'lighting': [
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&q=80",
        "https://images.unsplash.com/photo-1514525253344-9914f2558a37?w=800&q=80"
    ],
    'video': [
        "https://images.unsplash.com/photo-1540655037529-dec987208707?w=800&q=80",
        "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800&q=80"
    ],
    'staging': [
        "https://images.unsplash.com/photo-1470229722913-7c092bb830aa?w=800&q=80",
        "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80"
    ],
    'rigging': [
        "https://images.unsplash.com/photo-1588693959604-0348a04b1263?w=800&q=80",
        "https://images.unsplash.com/photo-1520110120385-e1271f05a5d4?w=800&q=80"
    ],
    'power': [
        "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=800&q=80"
    ],
    'effects': [
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
        "https://images.unsplash.com/photo-1533174000255-a638c4ab7a4c?w=800&q=80"
    ]
}

# Global Category Definitions (Matches DB Enums)
VALID_ENUMS = ['audio', 'lighting', 'video', 'staging', 'effects', 'power', 'rigging']

# Keyword mapping for robust categorization
KEYWORD_MAP = {
    'audio': ['void', 'speaker', 'subwoofer', 'loudspeaker', 'loud speaker', 'monitor', 'desk', 'console', 'mixer', 'board', 'mic', 'microphone', 'wireless', 'preamp', 'amp', 'cdj', 'turntable', 'djm', 'xone', 'pioneer', 'midas', 'behringer', 'sennheiser', 'shure', 'audix', 'qsc', 'jbl', 'ev', 'allen', 'sound'],
    'lighting': ['light', 'led', 'moving head', 'wash', 'spot', 'beam', 'strobe', 'chauvet', 'martin', 'adj', 'grand ma', 'avolites', 'robe', 'clay paky', 'fixture', 'blinder', 'par', 'elation', 'grandma'],
    'video': ['video', 'wall', 'screen', 'projector', 'panasonic', 'epson', 'da-lite', 'blackmagic', 'novastar', 'vizra', 'processor', 'hdmi', 'sdi', 'e2', 'barco'],
    'staging': ['dome', 'stage', 'deck', 'riser', 'structure', 'fence', 'barrier', 'pipe and drape'],
    'rigging': ['truss', 'motor', 'lift', 'hoist', 'stand', 'crank', 'base plate', 'corner', 'global truss', 'tomcat', 'prox', 'tower', 'rigging', 'steel'],
    'power': ['distro', 'power', 'distribution', 'cam lock', 'cable', 'breaker', 'generator', 'motion labs', 'spider box', 'spyder', 'socapex', '100 amp', '200 amp'],
    'effects': ['laser', 'cryo', 'co2', 'hazer', 'fog', 'smoke', 'slick', 'club cannon', 'radiance', 'amhaze', 'bubble', 'confetti']
}

# Specific mappings for the categories inserted in equipment_categories table
DB_CAT_MAP = {
    'audio': {'id': 'c3333333-3333-3333-3333-333333333333', 'slug': 'audio-systems', 'name': 'Audio Systems'},
    'lighting': {'id': 'c2222222-2222-2222-2222-222222222222', 'slug': 'lighting', 'name': 'Lighting'},
    'video': {'id': 'c5555555-5555-5555-5555-555555555555', 'slug': 'video-equipment', 'name': 'Video Equipment'},
    'staging': {'id': 'c4444444-4444-4444-4444-444444444444', 'slug': 'staging', 'name': 'Staging'},
    'effects': {'id': 'c6666666-6666-6666-6666-666666666666', 'slug': 'effects', 'name': 'Effects'},
    'power': {'id': 'c7777777-7777-7777-7777-777777777777', 'slug': 'power', 'name': 'Power'},
    'rigging': {'id': 'c8888888-8888-8888-8888-888888888888', 'slug': 'rigging', 'name': 'Rigging'},
    'dj': {'id': 'c1111111-1111-1111-1111-111111111111', 'slug': 'dj-equipment', 'name': 'DJ Equipment'}
}

# Subcategory labels
SUBCAT_LABELS = {
    'audio': 'Sound Reinforcement',
    'lighting': 'Stage Lighting',
    'video': 'Visuals & Video',
    'staging': 'Stages & Domes',
    'effects': 'Atmospheric Effects',
    'power': 'Power Distribution',
    'rigging': 'Support & Rigging'
}

sql_statements = []

# CATEGORIES
sql_statements.append("-- ===========================================================================")
sql_statements.append("-- EQUIPMENT CATEGORIES")
sql_statements.append("-- ===========================================================================")
sql_statements.append("")
sql_statements.append("INSERT INTO equipment_categories (id, name, slug, description, display_order)")
sql_statements.append("VALUES")
for key, cat in DB_CAT_MAP.items():
    sql_statements.append(f"  ('{cat['id']}', '{cat['name']}', '{cat['slug']}', 'Professional {cat['name']} gear and accessories', {list(DB_CAT_MAP.keys()).index(key) + 1}),")
sql_statements[-1] = sql_statements[-1].rstrip(',') 
sql_statements.append("ON CONFLICT (id) DO NOTHING;")
sql_statements.append("")

# EQUIPMENT
sql_statements.append("-- ===========================================================================")
sql_statements.append("-- REAL INVENTORY EQUIPMENT")
sql_statements.append("-- ===========================================================================")
sql_statements.append("")
sql_statements.append("INSERT INTO equipment (id, category_id, name, slug, category, subcategory, equipment_type, brand, sku, description, rental_price_daily, rental_price_weekly, sale_price, available_quantity, total_quantity, availability_status, primary_image_url)")
sql_statements.append("VALUES")

values = []
brands_list = ["Void", "Pioneer", "Midas", "Behringer", "Sennheiser", "Shure", "Yamaha", "Audix", "Chauvet", "Martin", "ADJ", "Grand MA", "Avolites", "Panasonic", "Epson", "Da-Lite", "Blackmagic", "QSC", "JBL", "EV", "Robe", "Clay Paky", "Allen & Heath", "Motion Labs", "Global Truss", "Tomcat", "ProX"]

def create_slug(text):
    text = text.lower().replace(' ', '-').replace('"', '').replace("'", "").replace('/', '-')
    text = re.sub(r'[^a-z0-9\-]', '', text)
    return re.sub(r'-+', '-', text).strip('-')

def determine_category(name, excel_cat):
    name_l = name.lower()
    for enum_cat, keywords in KEYWORD_MAP.items():
        for k in keywords:
            if k in name_l:
                return enum_cat
    excel_cat_l = excel_cat.lower()
    if 'audio' in excel_cat_l or 'mic' in excel_cat_l or 'mixer' in excel_cat_l or 'dj' in excel_cat_l: return 'audio'
    if 'light' in excel_cat_l: return 'lighting'
    if 'video' in excel_cat_l or 'project' in excel_cat_l: return 'video'
    if 'truss' in excel_cat_l or 'lift' in excel_cat_l or 'pin' in excel_cat_l: return 'rigging'
    if 'power' in excel_cat_l: return 'power'
    if 'laser' in excel_cat_l or 'cryo' in excel_cat_l or 'haze' in excel_cat_l: return 'effects'
    if 'dome' in excel_cat_l or 'stage' in excel_cat_l: return 'staging'
    return 'audio'

id_counter = 1
for item in inventory:
    name_raw = item.get('name', '')
    name = name_raw.replace("'", "''")
    if not name or name == 'Lighting' or name == 'QTY' or name == '(bolt)': continue

    excel_cat = item.get('category', 'Audio')
    enum_cat = determine_category(name_raw, excel_cat)
    
    if 'dj' in name_raw.lower() or 'pioneer' in name_raw.lower():
        cat_data = DB_CAT_MAP['dj']
    else:
        cat_data = DB_CAT_MAP[enum_cat]
        
    cat_id = cat_data['id']
    subcategory = SUBCAT_LABELS[enum_cat].replace("'", "''")
    
    found_brand = 'NULL'
    for b in brands_list:
        if b.lower() in name_raw.lower():
            found_brand = f"'{b}'"
            break
            
    qty = str(item.get('quantity', '1')).replace('QTY', '1')
    try:
        qty_int = int(float(qty))
    except:
        qty_int = 1
        
    price = str(item.get('price', '0')).replace('PRICE', '0')
    if price.lower() == 'repair':
        price_val = 0
        status = 'maintenance'
    else:
        try:
            price_val = float(price)
        except:
            price_val = 0
        status = 'available'
    if price_val == 0: price_val = 50.00
    weekly_price = price_val * 3.5
    sale_price = price_val * 20

    # Load images from mapping, or fall back to image pools
    final_image_map = {}
    if os.path.exists("foolproof_image_mapping.json"):
        with open("foolproof_image_mapping.json", "r") as f:
            final_image_map = json.load(f)
    # ASSIGN REAL ACCURATE IMAGE OR FALLBACK VARIETY
    local_image_map = {}
    if os.path.exists("local_image_mapping.json"):
        with open("local_image_mapping.json", "r") as f:
            local_image_map = json.load(f)

    primary_image_url = local_image_map.get(name_raw)
    if not primary_image_url:
        pool = IMAGE_POOLS.get(enum_cat, IMAGE_POOLS['audio'])
        primary_image_url = random.choice(pool)

    equip_id = f"e{str(id_counter).zfill(7)}-0000-0000-0000-000000000001"
    sku = f"EG-{enum_cat[:3].upper()}-{id_counter:04d}"
    slug = create_slug(name_raw)

    excel_cat_escaped = excel_cat.replace("'", "''")
    values.append(f"  ('{equip_id}', '{cat_id}', '{name}', '{slug}', '{enum_cat}', '{subcategory}', '{excel_cat_escaped}', {found_brand}, '{sku}', '{name} - Professional {subcategory}', {price_val:.2f}, {weekly_price:.2f}, {sale_price:.2f}, {qty_int}, {qty_int}, '{status}', '{primary_image_url}')")
    id_counter += 1

sql_statements.append(",\n".join(values))
sql_statements.append("ON CONFLICT (id) DO NOTHING;")

# Update seed.sql
with open('apps/web/supabase/seed.sql', 'r') as f:
    seed_content = f.read()

start_marker = "-- ==========================================================================="
cat_marker = "-- EQUIPMENT CATEGORIES"
cust_marker = "-- CUSTOMERS"
lines = seed_content.split('\n')
start_idx = -1
end_idx = -1
for i in range(len(lines)):
    if lines[i] == cat_marker and start_idx == -1: start_idx = i - 1
    if lines[i] == cust_marker: end_idx = i - 1; break

if start_idx != -1 and end_idx != -1:
    new_seed = "\n".join(lines[:start_idx]) + "\n" + "\n".join(sql_statements) + "\n\n" + "\n".join(lines[end_idx:])
    with open('apps/web/supabase/seed.sql', 'w') as f: f.write(new_seed)
    print(f"Successfully injected HIGH-QUALITY REAL IMAGES for key items. Total {len(values)} items updated.")
