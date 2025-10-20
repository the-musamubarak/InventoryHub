from flask import Flask, jsonify, request
from inventory_data import inventory
from flask_cors import CORS   # <-- add this

app = Flask(__name__)
CORS(app)   # <-- allow frontend to fetch data

@app.route('/')
def home():
    return "InventoryHub API Running"

@app.route('/api/items', methods=['GET'])
def get_items():
    return jsonify(inventory)

@app.route('/api/items', methods=['POST'])
def add_item():
    data = request.get_json()
    inventory.append(data)
    return jsonify({"message":"Item added","data":data}), 201

if __name__ == "__main__":
    app.run(debug=True)
