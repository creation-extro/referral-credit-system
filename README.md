# Referral & Credit System (FileSure) – Full Stack App

Simple full-stack app where users register/login, get a unique referral link, and earn credits when their referrals make a first purchase.

## Tech Stack
- Frontend: React (Vite) + Tailwind CSS
- Backend: Node.js + Express + Mongoose (MongoDB)
- Auth: JWT (bcrypt for hashing)

## Project Structure
```
referral-system/
 ├── backend/
 │   ├── server.js
 │   ├── models/User.js
 │   ├── routes/
 │   │   ├── authRoutes.js
 │   │   ├── referralRoutes.js
 │   │   ├── purchaseRoutes.js
 │   │   └── dashboardRoutes.js
 │   ├── controllers/
 │   │   ├── authController.js
 │   │   ├── purchaseController.js
 │   │   └── dashboardController.js
 │   ├── middleware/authMiddleware.js
 │   ├── utils/
 │   │   ├── db.js
 │   │   └── generateReferralCode.js
 │   └── env.example  ← copy to .env and fill values
 ├── frontend/
 │   ├── index.html
 │   ├── vite.config.js
 │   ├── tailwind.config.js
 │   ├── postcss.config.js
 │   ├── src/
 │   │   ├── App.js
 │   │   ├── index.css
 │   │   ├── main.jsx
 │   │   ├── context/AuthContext.jsx
 │   │   ├── utils/api.js
 │   │   ├── components/
 │   │   │   ├── Navbar.jsx
 │   │   │   ├── ProtectedRoute.jsx
 │   │   │   └── StatCard.jsx
 │   │   └── pages/
 │   │       ├── Register.jsx
 │   │       ├── Login.jsx
 │   │       └── Dashboard.jsx
 └── README.md
```

## Features
- Register, login, logout
- Each user gets a unique referral code and link: `https://app/register?r=CODE`
- If a referred user completes their first purchase, both get 2 credits
- Dashboard: total referred, converted users (purchased), total credits, referral link + copy
- “Buy Product” button simulates first purchase

## Environment Variables
Copy `backend/env.example` to `backend/.env` and fill:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret
PORT=5000
CLIENT_URL=http://localhost:5173
APP_BASE_URL=http://localhost:5173
```
Optionally set in `frontend` a `VITE_API_BASE` if your backend runs elsewhere:
```
VITE_API_BASE=http://localhost:5000
```

## Setup & Run Locally
1) Backend
```
cd backend
npm install
npm run dev
```
- Server: `http://localhost:5000`
- Health: `GET /api/health`

2) Frontend
```
cd frontend
npm install
npm run dev
```
- App: `http://localhost:5173`

Ensure `CLIENT_URL` in backend `.env` includes `http://localhost:5173` for CORS.

## API Overview
- Auth
  - POST `/api/auth/register` { name, email, password, referralCode? }
  - POST `/api/auth/login` { email, password }
  - GET `/api/auth/me` (Bearer token)
- Purchase
  - POST `/api/purchase` (Bearer token) → first purchase awards credits
- Dashboard
  - GET `/api/dashboard` (Bearer token)
- Referral
  - GET `/api/referral/link` (Bearer token)

## Data Model (Mongoose)
User
```
{
  name: String,
  email: String,
  password: String,
  referralCode: String,
  referredBy: String,
  credits: { type: Number, default: 0 },
  hasPurchased: { type: Boolean, default: false },
  referredUsers: [String]
}
```

## Credit Logic
- On registration with `?r=CODE` or payload `referralCode`: link new user → `referredBy = CODE`
- Track referral emails in referrer’s `referredUsers` (for dashboard count)
- On first purchase (`hasPurchased === false` → `true`):
  - +2 credits to purchaser
  - +2 credits to referrer (if exists)
  - Prevent double-credit by checking `hasPurchased`

## Frontend Notes
- State: React Context (`AuthContext`)
- Auth token stored in `localStorage`
- Tailwind for UI
- Minimal, responsive layout

## Deployment Notes
- Backend: Render/Railway/Heroku — set env vars above
- Frontend: Vercel/Netlify — set `VITE_API_BASE` to hosted API URL
- Set `CLIENT_URL` on backend to your frontend URL for CORS

## UML Diagram
Add `UML_diagram.png` at project root when ready.

## Troubleshooting
- CORS errors: verify `CLIENT_URL` and ports
- 401 errors: ensure `Authorization: Bearer <token>` header set
- Duplicate referral code: auth controller re-generates until unique

