from flask import Flask, request, jsonify
from ingredient_parser import parse_ingredient, merge_ingredients

app = Flask(__name__)


@app.route("/shopping-list", methods=["POST"])
def shopping_list():
    data = request.json
    ingredients = data.get("ingredients", [])
    parsed = [parse_ingredient(i) for i in ingredients]
    merged = merge_ingredients(parsed)
    return jsonify({"shopping_list" : merged})


if __name__ == "__main__":
    app.run(debug=True)