# EcoShare – Campus Carpooling Web Application

A full-stack starter project built with React + Vite, Node.js + Express, and MongoDB.

## Features
- Student registration and login (JWT authentication)
- Publish rides with route, date, time, seats and optional price
- Search/filter available rides
- Book a seat and cancel your booking
- Student profile and "My bookings"
- Admin endpoints to list/manage students and approve student email domains
- Responsive UI

## Requirements
- Node.js 18+
- MongoDB Community Server or MongoDB Atlas
- npm

## 1. Backend setup
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI`, `JWT_SECRET`, and `ADMIN_EMAIL` in `server/.env`.
The API runs at `http://localhost:5000`.

To make the first admin account, register with the email configured as `ADMIN_EMAIL`.
That account receives the admin role automatically.

## 2. Frontend setup
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`).

## Important notes
- This is a project starter, not a production deployment. Use HTTPS, strong secrets,
  email verification, rate limiting, audit logs and stronger admin provisioning before deployment.
- Student email approval is implemented as an admin-managed allowlist of email domains.
  Configure `ALLOWED_EMAIL_DOMAINS` in `.env` (comma-separated). If empty, registration is open.
- A booking reserves one seat. The server uses atomic seat updates and prevents overbooking and duplicate active bookings.
- For a real college deployment, replace the sample domain allowlist with your institution's
  approved student email list or verification process.
