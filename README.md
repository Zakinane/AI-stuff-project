# Student Success AI

Academic performance prediction and recommendation platform built with **React**, **Flask**, and a trained **Random Forest** classifier.

## Architecture

- **`frontend/`**: Create React App dashboard (`Dashboard`, `Students`, `Prediction`, `Recommendations`, `Evaluation`) with persistent local student state.
- **`backend/`**: Flask REST API (`app.py`) serving the pre-trained `model_full.joblib` model and evaluating metrics against `test.csv`.

## API Endpoints

- `GET /api/health` - Server and model health check.
- `POST /api/predict` - Predicts `High`, `Moderate`, or `Low` performance from `{ studytime, absences, failures, G1, G2 }`.
- `POST /api/recommendations` - Generates personalized academic improvement suggestions.
- `GET /api/evaluation` - Returns accuracy, precision, recall, F1-score, and confusion matrix on `test.csv`.

## Local Setup

### 1. Backend (Flask)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### 2. Frontend (React)
```bash
cd frontend
cp .env.example .env
npm install
npm start
```

### 3. Backend Smoke Tests
```bash
cd backend
python -m unittest test_api.py
```

## Team Responsibilities

- **AI & Data**: Dataset preprocessing, Random Forest training (`model_full.joblib`), and evaluation on held-out `test.csv`.
- **Backend**: Flask REST API (`app.py`) and validation/recommendation rules.
- **Frontend & Integration**: UI/UX design, interactive student management, API integration, and evaluation visualization.
