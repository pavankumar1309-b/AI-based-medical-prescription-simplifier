# AI-Based Medical Prescription Simplifier

MediSimpl is a full-stack healthcare application that uses Gemini AI to bridge the gap between complex doctor prescriptions and patient understanding.

## Features
- **OCR Extraction**: Automatically reads handwritten doctor prescriptions from images.
- **AI Simplification**: Converts medical jargon and Latin terms into plain English.
- **Dosage Guide**: Clearly explains how and when to take each medicine.
- **Voice Synthesis**: Read out the instructions for elderly or visually impaired users.
- **PDF Export**: Generate a clean, simplified report to keep or share with family.
- **History Dashboard**: Track your previous prescriptions securely.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide icons.
- **Backend**: Express.js (Node.js) acting as a unified API & static file server.
- **AI**: Gemini 3 Flash for multi-modal OCR and medical reasoning.
- **Database/Auth**: Firebase Firestore & Firebase Authentication.

## Setup Instructions
1. **Gemini API Key**: Ensure `GEMINI_API_KEY` is set in your environment (AI Studio Secrets).
2. **Firebase Setup**:
   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
   - Enable **Authentication** (Google Sign-In).
   - Enable **Cloud Firestore**.
   - Copy your config into `src/services/firebase.ts` or set the `VITE_FIREBASE_*` environment variables.
3. **Deployment**:
   - Run `npm run build` to create the production bundle.
   - Run `npm start` to launch the Express server.

## Safety Disclaimer
MediSimpl is an AI assistant designed for educational purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always follow the instructions provided by your licensed healthcare provider.
