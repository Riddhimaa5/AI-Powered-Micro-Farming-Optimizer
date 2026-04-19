HEAD
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/766114c6-b7d1-405b-8b2a-2aa8a16bfc28

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
AI Micro Farming Optimizer

AI Micro Farming Optimizer is a web application that helps farmers detect plant diseases and get farming advice using AI.

Farmers can upload a photo of a plant leaf, and the system analyzes it to identify possible diseases. The platform then provides treatment suggestions and allows farmers to ask questions using an AI chatbot.

The goal of this project is to make farming support simple, accessible, and available in multiple languages, especially for farmers in rural areas.

Features

Plant Disease Detection
Farmers can upload an image of a plant leaf to detect possible diseases and receive treatment suggestions.

AI Chatbot
Farmers can ask questions about crop diseases, fertilizers, irrigation, and other farming topics.

Multilingual Support
The platform supports multiple languages such as English, Hindi, Kannada, Tamil, Telugu, Malayalam, Marathi, Bengali, Gujarati, and Punjabi.

Mobile Friendly
The interface is designed to work well on mobile phones.

Low Internet Optimization
The system uses image compression and lightweight design so it can work in areas with slow internet.

Tech Stack

Frontend: React, Tailwind CSS
Backend: Python (FastAPI / Flask)
AI Model: TensorFlow / PyTorch
Database: MySQL

Project Structure
ai-micro-farming-optimizer
│
├── frontend
├── backend
├── database
└── README.md
d7a797bfdbe0218f830113167e3b5dc4464534ae
