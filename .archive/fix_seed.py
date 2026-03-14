import re

with open('apps/web/supabase/seed.sql', 'r') as f:
    content = f.read()

content = content.replace(
    'INSERT INTO equipment (id, category_id, name, sku, description, rental_price_daily, rental_price_weekly, sale_price, available_quantity, total_quantity, availability_status)',
    'INSERT INTO equipment (id, category_id, name, slug, category, sku, description, rental_price_daily, rental_price_weekly, sale_price, available_quantity, total_quantity, availability_status)'
)

def replacer(match):
    id_val = match.group(1)
    cat_id = match.group(2)
    name = match.group(3)
    sku = match.group(4)
    
    slug = name.lower().replace(' ', '-').replace('&', 'and').replace(':', '-').replace('.', '-').replace('"', '')
    slug = re.sub(r'[^a-z0-9\-]', '', slug)
    slug = re.sub(r'-+', '-', slug)
    
    cat_map = {
        'c1111111': 'audio',
        'c2222222': 'lighting',
        'c3333333': 'audio',
        'c4444444': 'staging',
        'c5555555': 'video'
    }
    cat = cat_map[cat_id[:8]]
    
    return f"('{id_val}', '{cat_id}',\n   '{name}', '{slug}', '{cat}', '{sku}',"

new_content = re.sub(
    r"\('([^']+)', '([^']+)',\n\s*'([^']+)', '([^']+)',",
    replacer,
    content
)

with open('apps/web/supabase/seed.sql', 'w') as f:
    f.write(new_content)
