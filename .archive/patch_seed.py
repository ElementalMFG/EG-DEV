import json
import re

with open('foolproof_image_mapping.json', 'r') as f:
    mapping = json.load(f)

with open('apps/web/supabase/seed.sql', 'r') as f:
    lines = f.readlines()

updated_count = 0
for i in range(len(lines)):
    line = lines[i]
    if line.startswith("  ('e000"):
        for name, url in mapping.items():
            if f"'{name}'" in line:
                # use regex to replace the last string inside quotes before the closing parenthesis
                # The line format ends like: 'available', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80'),
                new_line = re.sub(r"'([^']+)'\)", f"'{url}')", line)
                if new_line != line:
                    lines[i] = new_line
                    updated_count += 1
                    break # moved to next line

with open('apps/web/supabase/seed.sql', 'w') as f:
    f.writelines(lines)

print(f"Updated {updated_count} lines in seed.sql with local Supabase image URLs.")
