# 🌱 AI Micro Farming Optimizer

AI Micro Farming Optimizer is a web-based application that helps farmers detect plant diseases using a trained CNN model and provides useful farming suggestions.

Farmers can upload an image of a plant leaf, and the system analyzes it to identify possible diseases and suggest treatments. The application is designed to be simple, fast, and accessible for rural users.

---

## 🚜 Problem

Farmers often face difficulty in identifying plant diseases at an early stage due to:

* Lack of expert guidance
* Limited digital tools
* Language barriers
* Low internet connectivity

This can lead to crop damage and reduced productivity.

---

## 💡 Solution

This project provides:

* AI-based plant disease detection using CNN
* Treatment suggestions for detected diseases
* A chatbot for farming-related queries
* Multilingual support
* Mobile-friendly interface

---

## ✨ Features

* **Plant Disease Detection**
  Upload a leaf image and get disease prediction with confidence score.

* **CNN Model (Trained)**
  A Convolutional Neural Network is trained on plant leaf images for classification.

* **AI Chatbot**
  Farmers can ask questions related to crops, diseases, and treatments.

* **Multilingual Support**
  Supports multiple Indian languages for better accessibility.

* **Low Internet Optimization**
  Lightweight design with image compression for rural usage.

---

## 🧠 Tech Stack

Frontend: React, Tailwind CSS
Backend: FastAPI (Python)
Machine Learning: TensorFlow (CNN Model)
Database: MySQL (optional)

---

## 📁 Project Structure

## AI Micro Farming Optimizer

```text
frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── app.py
│   ├── model/
│   │   ├── train.py
│   │   ├── model.h5
│   │   └── labels.json
│
└── README.md
```.
---

## ⚙️ How It Works

1. User uploads a plant leaf image
2. The backend preprocesses the image
3. The CNN model predicts the disease
4. The result (disease + confidence + treatment) is returned
5. The frontend displays the result

---

## ▶️ How to Run

### 1. Clone the repository

git clone <https://github.com/Riddhimaa5/AI-Powered-Micro-Farming-Optimizer>
cd AI Micro Farming Optimizer

---

### 2. Run Backend

cd backend
pip install -r requirements.txt
uvicorn app:app --reload

---

### 3. Run Frontend

cd frontend
npm install
npm run dev

---

## 🧪 Example Output

Input: Plant leaf image
Output:

* Disease: Tomato Early Blight
* Confidence: 91%
* Treatment: Use fungicide, remove infected leaves

---

## 🚀 Future Scope

* Improve model accuracy with larger datasets
* Add real-time disease detection using camera
* Integrate weather-based farming alerts
* Add voice-based interaction for farmers

---

## 📚 References

* PlantVillage Dataset
* TensorFlow Documentation
* Research papers on plant disease detection

---

## 📌 Note

This project is developed for academic and educational purposes.
