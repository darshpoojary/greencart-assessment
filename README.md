# GreenCart Logistics - Full Stack Assessment (Prepared package)

This package contains a ready-to-run **backend** and a minimal **frontend scaffold** (source files) plus seed CSVs.
Unzip and follow the instructions below to run locally, seed the database, push to GitHub, and deploy.

## What's included
- backend/: Express + Mongoose backend with routes, simulation logic, auth, and seed script.
- frontend/: React (Vite) minimal app source (pages + components).
- backend/src/seed-data/: your provided CSVs (drivers.csv, routes.csv, orders.csv).
- README (this file) and .env.example files.

## Quick start (backend)
1. Install Node 18+, Git, VS Code.
2. Create a MongoDB Atlas cluster and copy the connection string.
3. In `backend/` copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
4. From terminal:
   ```bash
   cd backend
   npm install
   npm run seed      # reads seed-data CSVs and populates the DB
   npm run dev       # starts server on port 4000 (nodemon)
   ```
5. API root: http://localhost:4000

## Quick start (frontend)
1. In another terminal:
   ```bash
   cd frontend
   npm install
   # set VITE_API_URL in frontend/.env (default is http://localhost:4000)
   npm run dev
   ```
2. Open http://localhost:5173

## Default manager login (for demo)
- username: `manager`
- password: `manager123`

## Seeding notes
- drivers.csv `past_week_hours` values are `|` separated and parsed accordingly.
- orders.csv `delivery_time` values are parsed into today's date/time.

## Important assumption
- Driver fatigue rule implemented as: **delivery time increases by 30%** if the driver worked >8 hours previous day.
  (Document this in your README before submission).

## Next steps for deployment
- Push the repo to GitHub (create remote, add, commit, push).
- Deploy backend to Render (set environment variables there).
- Deploy frontend to Vercel (set VITE_API_URL to backend URL).
- Record walkthrough video (8-10 minutes) showing login, CRUD, simulation, dashboard.

