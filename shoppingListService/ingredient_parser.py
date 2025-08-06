import re
from collections import defaultdict

def parse_ingredient(ingredient_str):
    ingredient_str = ingredient_str.strip()

    # Quantity-Unit-Item [200][g][flour]
    match = re.match(r"^(?P<quantity>[\d./]+)\s*(?P<unit>[a-zA-Z]+)\s+(?P<item>.+)$", ingredient_str)
    if match:
        qty = match.group("quantity")
        unit = match.group("unit")
        item = match.group("item").lower().strip()
    else:
        # Quantity-item  [5][eggs]
        match = re.match(r"^(?P<quantity>[\d./]+)\s+(?P<item>.+)$", ingredient_str)
        if match:
            qty = match.group("quantity")
            unit = ""
            item = match.group("item").lower().strip()
        else:
            # Item   [Olive oil]
            qty = 1.0
            unit = ""
            item = ingredient_str.lower()

    try:
        qty = float(eval(str(qty))) if qty != 1.0 else 1.0
    except:
        qty = 1.0

    return {
        "quantity": qty,
        "unit": unit,
        "item": item
    }

def merge_ingredients(parsed_list):
    merged = defaultdict(lambda: {"quantity": 0, "unit": "", "item": ""})

    for ingr in parsed_list:

        key = f"{ingr['unit']}:{ingr['item']}"
        merged[key]["quantity"] += ingr["quantity"]
        merged[key]["unit"] = ingr["unit"]
        merged[key]["item"] = ingr["item"]

    result = list(merged.values())
    #print(result)

    return result
