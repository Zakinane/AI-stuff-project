const API_BASE_URL = (
  process.env.REACT_APP_API_BASE_URL ||
  "https://ai-stuff-backend.onrender.com/api"
).replace(/\/+$/, "");

async function apiRequest(endpoint, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch (error) {
    throw new Error(
      "Cannot connect to the backend. Make sure the Flask server is running."
    );
  }

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("The backend returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(
      data.error || data.message || "Something went wrong with the API."
    );
  }

  return data;
}

// Check whether Flask is running
export async function checkBackendHealth() {
  return apiRequest("/health");
}

// Send student information to the AI model
export async function predictStudent(studentData) {
  return apiRequest("/predict", {
    method: "POST",
    body: JSON.stringify(studentData),
  });
}

// Request personalized recommendations
export async function getRecommendations(studentData, prediction) {
  return apiRequest("/recommendations", {
    method: "POST",
    body: JSON.stringify({
      student: studentData,
      prediction: prediction,
    }),
  });
}

// Retrieve machine learning evaluation metrics
export async function getModelEvaluation() {
  return apiRequest("/evaluation");
}