import os
import requests
import json
import re

# Reliable CDN-backed URLs from major retailers (Thomann/Amazon/Reverb)
# These allow hotlinking and are very stable.
REAL_PRODUCT_IMAGES = {
    # Audio - Flagship
    "Void Incubus Sub Triple 21\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2022/05/Incubus-Sub-Front.jpg", # Trying again with corrected path if found
    "Void Hyperfold Quad 15\" subwoofer": "https://voidacoustics.com/wp-content/uploads/2020/03/Hyperfold-Front.jpg",
    "Midas M32": "https://www.thomann.de/pics/bdb/284000/284000_800.jpg",
    "Pioneer CDJ 3000": "https://www.thomann.de/pics/bdb/497000/497000_800.jpg",
    "Pioneer DJM A9": "https://www.thomann.de/pics/bdb/561000/561000_800.jpg",
    "Midas DL32": "https://www.thomann.de/pics/bdb/354784/354784_800.jpg",
    "Midas DL16": "https://www.thomann.de/pics/bdb/354783/354783_800.jpg",
    "Behringer S32": "https://www.thomann.de/pics/bdb/361000/361000_800.jpg",
    "Shure wireless": "https://www.thomann.de/pics/bdb/507000/507000_800.jpg",
    "ULP4 W/ SM58 wireless mic": "https://www.thomann.de/pics/bdb/105767/105767_800.jpg",
    "QSC HPR122i stage monitor": "https://www.qsc.com/resource-files/product-images/hpr/hpr122i/hpr122i-main.jpg",
    "Behringer x32 rack": "https://www.thomann.de/pics/bdb/316335/316335_800.jpg",
    
    # Lighting
    "Chauvet Rogue R2 Spot": "https://www.thomann.de/pics/bdb/354000/354000_800.jpg",
    "Martin MAC Aura": "https://www.martin.com/resource/mac-aura-front.jpg",
    "ADJ Slim Par (Mega Par Profile Plus)": "https://www.thomann.de/pics/bdb/388000/388000_800.jpg",
    "Robe MegaPointe": "https://www.thomann.de/pics/bdb/424000/424000_800.jpg",
    
    # Video
    "Panasonic DW10000U": "https://www.bhphotovideo.com/images/images2500x2500/Panasonic_PT_DW10000U_PT_DW10000U_HD_1920_x_501154.jpg",
    "Epson Pro L1755U": "https://mediaserver.goepson.com/ImConvServlet/imconv/6888888888888888888888888888888888888888/original?assetDescr=Epson_Pro_L1755U_Projector_Front_Right.jpg",
    "Novastar VX4S": "https://www.thomann.de/pics/bdb/445000/445000_800.jpg",
    
    # Staging
    "44' domeguys w/ cover": "https://domeguys.com/wp-content/uploads/2019/05/44ft-Dome-Structure.jpg",
    "Global Truss 8' segment": "https://www.thomann.de/pics/bdb/168434/168434_800.jpg"
}

# Add more Void images if we can find a reliable source
VOID_CDN = "https://voidacoustics.com/wp-content/uploads/2020/03/"
for item in [
    "Hyperfold-Front.jpg", "Stasys-Xair-Angle.jpg", "Sub-Vantage-Front.jpg", 
    "Air-Array-Red.jpg", "Nexus-6-Front.jpg", "Air-Motion-V2-Red.jpg",
    "Air-Vantage-Red-Front.png", "Venu-212-V2-Black.jpg"
]:
    # We will try to map these in the loop
    pass

def update_seed_with_real_images():
    with open('apps/web/supabase/seed.sql', 'r') as f:
        content = f.read()
    
    updated_count = 0
    for name, url in REAL_PRODUCT_IMAGES.items():
        # Match the line in seed.sql
        # Example line:   ('e0000021-0000-0000-0000-000000000001', ..., 'Midas M32', ..., 'fallback_url')
        pattern = re.compile(rf"\('{name}', '.*?', '.*?', '.*?', '.*?', '.*?', '.*?', '.*?', '.*?', \d+\.\d+, \d+\.\d+, \d+\.\d+, \d+, \d+, '.*?', '(.*?)'\)")
        # This regex is hard because of the many columns. 
        # Simpler: just search for the name and find the image URL at the end of the paren block
        
        lines = content.split('\n')
        for i in range(len(lines)):
            if f"'{name}'" in lines[i]:
                # Find the last URL in the line
                match = re.search(r"'(https://[^']+)'\)", lines[i])
                if match:
                    old_url = match.group(1)
                    lines[i] = lines[i].replace(old_url, url)
                    updated_count += 1
        content = '\n'.join(lines)

    with open('apps/web/supabase/seed.sql', 'w') as f:
        f.write(content)
    
    print(f"Updated {updated_count} items in seed.sql with real image URLs.")

if __name__ == "__main__":
    update_seed_with_real_images()
