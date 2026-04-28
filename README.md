# Election Process Education Assistant & Campaign Management ERP

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)
![React](https://img.shields.io/badge/React-v18-blue.svg)

A full-stack, AI-powered web application designed to educate citizens about the Indian election process (MP, MLA, Municipal, ZP levels) while serving as a comprehensive Campaign Management ERP for candidates and campaign managers.

## 📖 Project Overview

This application bridges the gap between civic education and campaign operations:
1. **Civic Education**: Empowers citizens and first-time voters with an interactive, step-by-step guide to understanding multi-tiered elections in India.
2. **Campaign Management**: Equips campaign managers, candidates, and volunteers with a modern dashboard to track voter sentiment, manage ward-level operations, and analyze real-time metrics.

## ✨ Key Features

- **Interactive Election Guide**: Visual timelines detailing the process from voter registration to election results.
- **Election Types Module**: Clear comparisons between Lok Sabha, Vidhan Sabha, Municipal, and Zilla Parishad elections.
- **Candidate & Party Management**: Tools to add, track, and manage candidates across multiple wards.
- **Voter Database**: Robust filtering by ward and sentiment (Supporter, Undecided, Opposition).
- **Analytics Dashboard**: Real-time visual charts for ward-wise data using Recharts.
- **AI Election Assistant**: An intelligent chatbot powered by Google Gemini to answer complex election queries.
- **OCR Voter Roll Scanner**: Local OCR processing via Tesseract.js to extract text from scanned voter lists.

## 🛠️ Technology Stack

| Component | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS, Recharts, React Router, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Database** | MySQL (Production via Hostinger) / SQLite (Local Dev via Prisma ORM) |
| **AI / Integrations** | Google Gemini API (LLM), Tesseract.js (Local OCR) |
| **Deployment** | Google Cloud Run |

## 🧠 AI Integration & Prompting Logic

The application leverages the **Google Gemini 1.5 Flash** model to power the Election Assistant chatbot.

### Prompt Engineering
The system uses a tightly scoped system prompt designed to ensure accurate, polite, and domain-specific responses. The core prompting logic is implemented in `backend/src/routes/ai.js`:

```javascript
const prompt = `You are an expert Election Assistant for Indian Elections. 
Explain concepts simply, politely, and accurately. 
User asks: ${message}`;
```

**Design Principles of the Prompt:**
- **Role Assignment (`expert Election Assistant`)**: Grounds the model in a specific persona, ensuring domain relevance.
- **Tone & Style Constraint (`simply, politely`)**: Ensures the assistant remains accessible to first-time voters and maintains a neutral, helpful tone.
- **Accuracy Directive (`accurately`)**: Reduces hallucination by explicitly instructing the model to focus on factual Indian election processes.

## 🚀 Setup Instructions

The project is structured to be easily runnable locally. 

### 1. Prerequisites
Ensure you have **Node.js (v18+)** installed.

### 2. Clone & Setup Repository

```bash
# Setup Backend
cd backend
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js

# Setup Frontend (in a new terminal window)
cd frontend
npm install
```

### 3. Environment Variables
Create a `.env` file in the `backend` directory. You will need a Google Gemini API key for the AI assistant.

```env
# backend/.env
DATABASE_URL="file:./dev.db" # Local SQLite Database
JWT_SECRET="supersecretkey123"
PORT=5000
GEMINI_API_KEY="your_gemini_api_key_here"
```

### 4. Run the Application

**Start the Backend:**
```bash
cd backend
npm run dev
```

**Start the Frontend:**
```bash
cd frontend
npm run dev
```

Navigate to `http://localhost:5173` in your browser.

## 🔌 API Reference

### AI Chatbot Endpoint
- **URL**: `POST /api/ai/chat`
- **Description**: Securely communicates with the Gemini API to generate election-related answers. The API key is kept safely on the server.
- **Body**: `{ "message": "User's question" }`

### OCR Scanning Endpoint
- **URL**: `POST /api/ocr/scan`
- **Description**: Performs Optical Character Recognition on uploaded images using `tesseract.js` directly on the Node server.
- **Content-Type**: `multipart/form-data`

## 🏗️ Architecture & Assumptions

1. **Database Flexibility**: While configured for SQLite in local development for a frictionless start, the Prisma schema can seamlessly migrate to MySQL/PostgreSQL for production.
2. **Authentication**: JWT validation is implemented on the backend. The frontend utilizes a mocked `DUMMY_TOKEN` flow to allow immediate access to dashboard features during development without requiring initial login setup.
3. **Cloud Native**: The application is containerized and optimized for deployment on serverless platforms like Google Cloud Run.

---
*Built with ❤️ for better civic engagement.*
