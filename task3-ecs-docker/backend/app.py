from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def index():
    return "Welcome to the Flask backend!"

@app.route("/process", methods=["POST"])
def process():
    data = request.get_json()
    name = data.get("name")

    return jsonify({
        "message": f"Hello {name}, data received successfully!"
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)