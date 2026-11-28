# Adapted from IBM Developer Skills Network course starter; modified for portfolio learning by repository owner (November 2026).
from pathlib import Path
import json
import os

from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DATA_FILE = Path(__file__).with_name("products.json")\nFRONTEND_DIR = Path(__file__).with_name("static")


def load_products():
    """Load the product catalogue from the bundled JSON data file."""
    with DATA_FILE.open(encoding="utf-8") as product_file:
        return json.load(product_file).get("products", [])


@app.get("/")\ndef frontend():\n    return send_from_directory(FRONTEND_DIR, "index.html")\n\n\n@app.get("/<path:asset_path>")\ndef frontend_assets(asset_path):\n    if asset_path in {"styles.css", "app.js"}:\n        return send_from_directory(FRONTEND_DIR, asset_path)\n    return jsonify({"message": "Not found"}), 404\n\n\n@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "product-catalogue"})


@app.get("/products")
def get_products():
    return jsonify({"products": [item["product"] for item in load_products()]})


@app.get("/getdealers/<product>")
def get_dealers(product):
    catalogue = load_products()
    match = next(
        (item for item in catalogue if item["product"].casefold() == product.casefold()),
        None,
    )
    if match:
        return jsonify({"dealers": match.get("Dealers", [])})
    return jsonify({"message": "Could not find dealers for this product"}), 404


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=False)
