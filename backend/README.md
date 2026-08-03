# Customer Feedback Analyser

## Overview

Customer Feedback Analyser is a full-stack AI-powered web application that analyzes customer reviews using Google's Gemini LLM. Users can enter multiple customer reviews, analyze them for sentiment and key themes, save the analysis into a SQLite database, and view previously saved feedback.

The project demonstrates the integration of a React frontend, FastAPI backend, Gemini AI, and SQLite database.

---

## Features

* Analyze multiple customer reviews at once.
* AI-powered sentiment analysis using Gemini 2.5 Flash.
* Automatically classifies each review as:

  * Positive
  * Negative
  * Neutral
* Generates a rating score from **1 to 5**.
* Extracts the main review theme (such as delivery, price, quality, service, or taste).
* Saves analyzed results into a SQLite database.
* Loads previously saved analysis history.
* Modern React user interface with responsive tables.

---

## Tech Stack

### Frontend

* React
* Vite
* Axios
* React Icons
* CSS

### Backend

* FastAPI
* Google Gemini 2.5 Flash
* Pydantic
* Python Dotenv

### Database

* SQLite

---

## Project Structure

```text
Customer_Feedback_Analyser
│
├── backend
│   ├── api.py
│   ├── Database.py
│   ├── feedback.db
│   ├── .env
│   └── requirements.txt
│
└── frontend
    ├── src
    │   ├── components
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── package.json
```

---

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

---

### 2. Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv .venv
```

Activate the virtual environment.

**Windows**

```bash
.venv\Scripts\activate
```

Install dependencies.

```bash
pip install -r requirements.txt
```

Create a `.env` file.

```text
GEMINI_API_KEY=YOUR_API_KEY
```

Run the FastAPI server.

```bash
uvicorn api:app --reload
```

The backend will be available at:

```
http://localhost:8000
```

Swagger documentation:

```
http://localhost:8000/docs
```

---

### 3. Frontend Setup

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint   | Description                               |
| ------ | ---------- | ----------------------------------------- |
| POST   | `/analyse` | Analyze a customer review using Gemini AI |
| POST   | `/save`    | Save analyzed reviews into SQLite         |
| GET    | `/history` | Retrieve all previously saved reviews     |

---

## Workflow

1. Enter one customer review per line.
2. Click **Analyse**.
3. FastAPI sends each review to Gemini 2.5 Flash.
4. Gemini returns:

   * Sentiment label
   * Score
   * Theme
5. Results are displayed in a table.
6. Click **Save Report** to store the results in SQLite.
7. Click **Load History** to view previously saved analyses.

---

