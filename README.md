# SkillTrack

SkillTrack is a learning progress tracker with a React dashboard for organizing skills and learning goals. The repository also includes an Express API backed by MongoDB.

## Features

- View a dashboard summary of skills, goals, and average skill progress.
- Create an account and sign in to keep each person's data private.
- Add skills with a category and progress percentage.
- Add, complete, and delete learning goals.
- Save skills and goals to MongoDB through the API.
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

## Deployment

Netlify and Render configuration is included in `netlify.toml` and `render.yaml`. See [DEPLOYMENT.md](./DEPLOYMENT.md) for the deployment sequence.

## API routes

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/me` (authenticated)
- `/api/skills` (authenticated)
- `/api/goals` (authenticated)
