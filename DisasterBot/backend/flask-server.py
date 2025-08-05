from flask import Flask, request, jsonify
import joblib
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin from React Native

# Load ML model and vectorizer
MODEL_PATH = os.path.join("models", "disaster_classifier.pkl")
VECTORIZER_PATH = os.path.join("models", "vectorizer.pkl")

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECTORIZER_PATH)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    if not data or "text" not in data:
        return jsonify({"error": "Missing input text"}), 400

    text = data["text"]
    vectorized_input = vectorizer.transform([text])
    prediction = model.predict(vectorized_input)[0]

    return jsonify({"prediction": prediction})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
