
import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from pathlib import Path
import joblib
import pandas as pd

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix
)

app = Flask(__name__)

default_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://ai-stuff-project.vercel.app",
]
extra_origins = [
    origin.strip()
    for origin in os.environ.get("CORS_ORIGINS", "").split(",")
    if origin.strip()
]

CORS(app, origins=default_origins + extra_origins)

BASE_DIR = Path(__file__).resolve().parent

model = joblib.load(BASE_DIR / "model_full.joblib")

FEATURES = [
    "studytime",
    "absences",
    "failures",
    "G1",
    "G2"
]

LABELS = ["High", "Moderate", "Low"]


def validate_student(data):
    if not isinstance(data, dict):
        return "Student data must be a JSON object"

    limits = {
        "studytime": (1, 4),
        "absences": (0, None),
        "failures": (0, None),
        "G1": (0, 20),
        "G2": (0, 20)
    }

    for feature, (minimum, maximum) in limits.items():
        value = data.get(feature)

        if type(value) is not int:
            return f"{feature} must be an integer"

        if value < minimum or (
            maximum is not None and value > maximum
        ):
            return f"Invalid value for {feature}"

    return None



@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "name": "Student Success AI",
        "status": "running"
    })



@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "model": "Random Forest"
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True)

    error = validate_student(data)

    if error:
        return jsonify({"error": error}), 400

    input_data = pd.DataFrame(
        [[data[feature] for feature in FEATURES]],
        columns=FEATURES
    )

    prediction = model.predict(input_data)[0]
    probabilities = model.predict_proba(input_data)[0]

    return jsonify({
        "prediction": str(prediction),
        "model": "Random Forest",
        "probabilities": {
            str(label): float(probability)
            for label, probability in zip(
                model.classes_, probabilities
            )
        }
    })


@app.route("/api/recommendations", methods=["POST"])
def recommendations():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "JSON object required"
        }), 400

    student = data.get("student")
    prediction = data.get("prediction")

    error = validate_student(student)

    if error:
        return jsonify({"error": error}), 400

    if prediction not in LABELS:
        return jsonify({
            "error": "Invalid prediction"
        }), 400

    results = []

    def add(category, title, description):
        results.append({
            "category": category,
            "title": title,
            "description": description
        })

    if student["studytime"] <= 2:
        add(
            "Study Habits",
            "Improve Study Routine",
            "Create a consistent weekly study schedule."
        )

    if student["absences"] >= 5:
        add(
            "Attendance",
            "Reduce Absences",
            "Attend classes regularly and review missed lessons."
        )

    if student["failures"] > 0:
        add(
            "Academic Support",
            "Seek Additional Support",
            "Consult teachers and review challenging topics."
        )

    if student["G2"] < student["G1"]:
        add(
            "Academic Progress",
            "Review Recent Performance",
            "Identify difficulties and revise weak subjects."
        )

    if prediction == "Low":
        add(
            "Academic Improvement",
            "Create an Improvement Plan",
            "Set achievable academic goals and seek tutoring."
        )

    elif prediction == "Moderate":
        add(
            "Academic Improvement",
            "Strengthen Academic Skills",
            "Practice challenging topics and monitor progress."
        )

    else:
        add(
            "Academic Progress",
            "Maintain Good Performance",
            "Continue effective study habits and set new goals."
        )

    return jsonify({
        "prediction": prediction,
        "recommendations": results
    })


@app.route("/api/evaluation", methods=["GET"])
def evaluation():
    test_path = BASE_DIR / "test.csv"

    if not test_path.exists():
        return jsonify({
            "error": "test.csv not found"
        }), 404

    test_data = pd.read_csv(test_path)

    required_columns = FEATURES + ["performance"]

    if not all(
        column in test_data.columns
        for column in required_columns
    ):
        return jsonify({
            "error": "Invalid test dataset columns"
        }), 422

    if test_data.empty:
        return jsonify({
            "error": "Test dataset is empty"
        }), 422

    if test_data[required_columns].isnull().any().any():
        return jsonify({
            "error": "Test dataset contains missing values"
        }), 422

    X_test = test_data[FEATURES]
    y_test = test_data["performance"]

    if not y_test.isin(LABELS).all():
        return jsonify({
            "error": "Invalid performance labels"
        }), 422

    y_pred = model.predict(X_test)

    accuracy = float(
        accuracy_score(y_test, y_pred)
    )

    precision = float(
        precision_score(
            y_test,
            y_pred,
            average="weighted",
            zero_division=0
        )
    )

    recall = float(
        recall_score(
            y_test,
            y_pred,
            average="weighted",
            zero_division=0
        )
    )

    f1 = float(
        f1_score(
            y_test,
            y_pred,
            average="weighted",
            zero_division=0
        )
    )

    matrix = confusion_matrix(
        y_test,
        y_pred,
        labels=LABELS
    ).tolist()

    return jsonify({
        "model": "Random Forest",

        "metrics": {
            "accuracy": accuracy,
            "precision": precision,
            "recall": recall,
            "f1_score": f1
        },

        "comparison": [
            {
                "algorithm": "Random Forest",
                "accuracy": accuracy,
                "status": "available"
            }
        ],

        "confusion_matrix": {
            "labels": LABELS,
            "matrix": matrix
        },

        "test_samples": len(test_data)
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000))
    )
