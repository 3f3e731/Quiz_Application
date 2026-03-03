# 🎯 Quiz Application (MERN Stack)

A full-stack Quiz Application built using the MERN stack (MongoDB, Express, React, Node.js).  
Users can attempt multiple-choice questions, get instant results, and view performance history.

---

## 🌍 Live Demo

Frontend: https://quiz-application-5.onrender.com/
Backend: https://quiz-application-3-enog.onrender.com

---

## 🚀 Features

- 📝 Multiple Choice Quiz System
- 📊 Automatic Score Calculation
- ✅ Pass / Fail Result Logic
- 🗄️ MongoDB Atlas Integration
- 🌐 Fully Deployed (Frontend + Backend)
- ⚡ Fast Vite + React Setup
- 🔁 RESTful API Architecture
- 📈 Result Tracking & Storage

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Redux Toolkit
- CSS
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- Morgan

---

## 📁 Project Structure

Quiz_Application/
│
├── client/                 # React Frontend (Vite)
│   ├── src/
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── server/                 # Express Backend
│   ├── controllers/
│   ├── models/
│   ├── database/
│   ├── router/
│   ├── .env
│   └── server.js
│
└── README.md

---

## ⚙️ Local Installation Guide

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/Quiz_Application.git
cd Quiz_Application
```

---

## 🖥️ Backend Setup

```bash
cd server
npm install
```

Create `.env` file inside `server/`:

```
ATLAS_URI=your_mongodb_connection_string
PORT=8080
```

Start backend:

```bash
node server.js
```

Server runs on:
```
http://localhost:8080
```

---

## 💻 Frontend Setup

```bash
cd client
npm install
```

Create `.env` file inside `client/`:

```
VITE_SERVER_HOSTNAME=http://localhost:8080
```

Start frontend:

```bash
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

---

## 🌐 Deployment Guide

### 🚀 Backend Deployment (Render Web Service)

- Root Directory: `server`
- Build Command:
  ```
  npm install
  ```
- Start Command:
  ```
  node server.js
  ```
- Environment Variable:
  ```
  ATLAS_URI=your_mongodb_connection_string
  ```

---

### 🚀 Frontend Deployment (Render Static Site)

- Root Directory: `client`
- Build Command:
  ```
  npm install && npm run build
  ```
- Publish Directory:
  ```
  dist
  ```
- Environment Variable:
  ```
  VITE_SERVER_HOSTNAME=https://your-backend-url.onrender.com
  ```

---

## 📡 API Endpoints

### Questions

GET → `/api/questions`  
POST → `/api/questions`  
DELETE → `/api/questions`

---

### Results

GET → `/api/result`  
POST → `/api/result`  
DELETE → `/api/result`

---

## 🧠 How It Works

1. Questions are stored in MongoDB Atlas.
2. Frontend fetches questions from backend API.
3. User selects answers.
4. Backend calculates score.
5. Pass/Fail status determined.
6. Result stored in database.
7. Result table displays user performance.

---

## 🔐 Environment Variables

### Backend

```
ATLAS_URI
PORT
```

### Frontend

```
VITE_SERVER_HOSTNAME
```

---

## 🧑‍💻 Author

Mridul Dhakad  
GitHub: https://github.com/3f3e731  

---

## 🔮 Future Improvements

- 🔐 JWT Authentication
- 🏆 Leaderboard Ranking
- ⏱️ Timer Based Quiz
- 📊 Analytics Dashboard
- 🎨 UI Enhancements

---

## 📜 License

This project is open-source and available under the MIT License.
