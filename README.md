# SkillTrack

SkillTrack is a learning progress tracker with a React dashboard for organizing skills and learning goals. The repository also includes an Express API backed by MongoDB.

## Features

- View a dashboard summary of skills, goals, and average skill progress.
- Add skills with a category and progress percentage.
- Add, complete, and delete learning goals.
- Access the backend health endpoint at `/api/health`.

## Tech stack

- Frontend: React, Vite, Tailwind CSS, and React Router
- Backend: Node.js, Express, and Mongoose
- Database: MongoDB

## Prerequisites

- Node.js and npm
- A MongoDB instance, local or hosted

## Setup

Install dependencies separately for the frontend and backend:

```powershell
cd "Frontend\.--"
npm install

cd "..\..\Backend"
npm install
```

Create `Backend\.env` with your MongoDB connection string:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/skilltrack
PORT=5000
CLIENT_URL=http://localhost:5173
```

`MONGODB_URI` is required. `PORT` and `CLIENT_URL` are optional; the defaults are `5000` and `http://localhost:5173`.

## Run locally

Open two terminals from the repository root.

Start the backend:

```powershell
cd "Backend"
npm run dev
```

Start the frontend:

```powershell
cd "Frontend\.--"
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production frontend build

```powershell
cd "Frontend\.--"
npm run build
```

The generated frontend files are placed in `Frontend\.--\dist`.

## API routes

- `GET /api/health`
- `/api/users`
- `/api/skills`
- `/api/goals`

Keep environment files and credentials out of version control. Do not commit `Backend\.env`.
