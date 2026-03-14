import pandas as pd
import json

df = pd.read_excel('docs/EG 2025 INVENTORY.xlsx')

inventory = []
current_category = "General"

for index, row in df.iterrows():
    col1 = str(row.iloc[0]).strip() if pd.notna(row.iloc[0]) else ""
    col2 = str(row.iloc[1]).strip() if pd.notna(row.iloc[1]) else ""
    col3 = str(row.iloc[2]).strip() if pd.notna(row.iloc[2]) else ""
    
    if not col1 or col1 == 'nan' or col1 == 'ITEM':
        continue
        
    # Check if it's a category header (col2 and col3 are empty, or it's a known header)
    if (not col2 or col2 == 'nan' or col2 == 'QTY') and (not col3 or col3 == 'nan' or col3 == 'PRICE'):
        # Some rows have 'Lighting\n230 watt Sharpy 7R beam'
        if '\n' in col1:
            parts = col1.split('\n')
            current_category = parts[0].strip()
            # The rest of the parts are items
            item_name = parts[1].strip()
            qty = str(row.iloc[1]).split('\n')[1] if '\n' in str(row.iloc[1]) else str(row.iloc[1])
            price = str(row.iloc[2]).split('\n')[1] if '\n' in str(row.iloc[2]) else str(row.iloc[2])
            
            if item_name and item_name.lower() != 'item':
                inventory.append({
                    "category": current_category,
                    "name": item_name,
                    "quantity": qty.strip() if qty and qty != 'nan' else '1',
                    "price": price.strip() if price and price != 'nan' else '0'
                })
        else:
            current_category = col1
        continue
        
    # Handle rows with \n (multiple items)
    if '\n' in col1:
        names = col1.split('\n')
        qtys = col2.split('\n') if '\n' in col2 else [col2] * len(names)
        prices = col3.split('\n') if '\n' in col3 else [col3] * len(names)
        
        for i in range(len(names)):
            n = names[i].strip()
            if not n: continue
            q = qtys[i].strip() if i < len(qtys) else (qtys[-1].strip() if qtys else '1')
            p = prices[i].strip() if i < len(prices) else (prices[-1].strip() if prices else '0')
            
            inventory.append({
                "category": current_category,
                "name": n,
                "quantity": q if q and q != 'nan' else '1',
                "price": p if p and p != 'nan' else '0'
            })
    else:
        inventory.append({
            "category": current_category,
            "name": col1,
            "quantity": col2 if col2 and col2 != 'nan' else '1',
            "price": col3 if col3 and col3 != 'nan' else '0'
        })

with open('inventory.json', 'w') as f:
    json.dump(inventory, f, indent=2)
