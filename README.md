# Resume Builder Web Application

A production-ready Resume Builder built with MERN stack featuring Email OTP authentication, multiple templates, and PDF export.

## Features

- **Email OTP Authentication** - Secure signup/login with 5-minute OTP expiry
- **3 Resume Templates** - Simple, Professional, and CV types
- **Template-Specific Validation** - CV template requires photo and social links
- **Color Customization** - Professional and CV templates support theme colors
- **PDF Download** - Export resumes as PDF
- **Live Statistics** - Real-time user and resume counters
- **Feedback System** - User feedback collection
- **Responsive Design** - Works on all devices
- **JWT Protected Routes** - Secure API endpoints

## Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Framer Motion
- html2pdf.js
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Nodemailer (Email OTP)
- bcryptjs


## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Gmail account with 2-Step Verification enabled
- Gmail App Password generated

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. The `.env` file is already configured with:
```env
PORT=5000
MONGO_URI=mongodb+srv://rautnayan73_db_user:9ZetTuJA5oxESqyk@cluster0.csl6jmk.mongodb.net/resumeBuilder?retryWrites=true&w=majority
JWT_SECRET=a8f5e2c9b4d7a1e6f3c8b5d2a9e7f4c1b8d5a2e9f6c3b0d7a4e1f8c5b2d9a6e3f0
EMAIL_USER=rautnayan73@gmail.com
EMAIL_PASS=akbfczuhpdrsoapp
CLIENT_URL=http://localhost:5173
```

4. Test environment setup:
```bash
npm test
```

5. Start the server:
```bash
npm start
```

Expected output:
- ✓ Server running on port 5000
- ✓ MongoDB Connected Successfully
- ✓ Email server is ready to send messages

6. Verify server is running:
Open http://localhost:5000/api/test in browser

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## Application Flow

1. User visits landing page
2. Views template options and live statistics
3. Selects a template
4. If not logged in → Redirected to login/signup
5. OTP sent to email (valid 5 minutes)
6. After verification → Redirected to Resume Builder
7. Fills resume form with validation
8. Clicks "Generate Resume"
9. Counter increments, metadata stored
10. Preview shown with download option
11. Downloads resume as PDF

## Template Details

### Simple Template
- Clean white layout
- No color customization
- Photo optional
- Basic sections

### Professional Template
- Modern design
- Color customization available
- Photo optional
- Social links section (GitHub, LinkedIn, Telegram, Portfolio)

### CV Template
- Detailed professional layout
- Color customization available
- **Photo MANDATORY**
- **Social links REQUIRED** (GitHub, Email, Telegram, LinkedIn)

## API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to email
- `POST /api/auth/signup` - Signup with OTP verification
- `POST /api/auth/login` - Login with credentials
- `GET /api/auth/me` - Get current user (Protected)

### Resume
- `POST /api/resume/track` - Track resume generation (Protected)

### Statistics
- `GET /api/stats` - Get live statistics (users & resumes)

### Feedback
- `POST /api/feedback` - Submit feedback

## Database Schema

### User
- name, email (unique), password (hashed), createdAt

### OTP
- email, otp, expiresAt (auto-delete), createdAt

### ResumeUsage
- userId, templateUsed (Simple/Professional/CV), createdAt

### ResumeCounter
- totalResumesCreated (single document)

### Feedback
- userId (optional), name, email, message, createdAt

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- OTP expiration (5 minutes)
- Protected API routes
- Environment variables for sensitive data
- Input validation

## Deployment

### Backend (Render/Railway/Heroku)
1. Push code to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Build production version: `npm run build`
2. Deploy `dist` folder
3. Update API URL in `frontend/src/services/api.js`

## Notes

- Resume content is NOT stored in database (only metadata)
- OTPs auto-delete after expiration
- Counter increments on each resume generation
- All templates support PDF download
- Responsive design for mobile/tablet/desktop

## License

MIT License