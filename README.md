# Resume Builder Web Application

## How to Run This Project

This project has two parts:
- Backend (Node.js + Express + MongoDB)
- Frontend (React + Vite)

---

## Prerequisites

Make sure you have:

- Node.js (v18 or above)
- MongoDB Atlas account
- Gmail account with:
  - 2-Step Verification enabled
  - App Password generated

---

## Backend Setup

### 1. Navigate to backend folder
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file inside backend folder

Add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:5173
```

### 4. Start backend server
```bash
npm start
```

You should see:
- Server running on port 5000
- MongoDB Connected Successfully
- Email server is ready to send messages

Test backend:
```
http://localhost:5000/api/test
```

---

## Frontend Setup

### 1. Navigate to frontend folder
```bash
cd frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start frontend
```bash
npm run dev
```

Frontend will run at:
```
http://localhost:5173
```

---

## Application Usage

1. Open http://localhost:5173
2. Signup/Login using Email OTP
3. Create your Resume
4. Download Resume as PDF

---