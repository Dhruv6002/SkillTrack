# Deploying SkillTrack

The repository includes a Netlify site configuration and a Render Blueprint for the API.

## Before deploying

- Confirm the MongoDB database is reachable from Render. For MongoDB Atlas, configure network access for the Render service using your provider's current egress IP guidance; avoid unrestricted database access.
- Keep the database connection string private. Do not commit it or paste it into public logs.
- URL-encode reserved characters in the database username or password before using the MongoDB connection string.
- Push the current code to the GitHub repository.

## Deploy the frontend

1. Import the repository into Netlify.
2. Netlify uses `netlify.toml` to build the Vite app from `Frontend/.--`.
3. After the Render API is available, set the Netlify environment variable `VITE_API_URL` to the API's HTTPS origin (for example, `https://your-service.onrender.com`; do not add `/api`).
4. Trigger a new Netlify deploy after setting the variable.

## Deploy the API

1. Create a Render Blueprint using the repository's `render.yaml`.
2. Set `MONGODB_URI` to the private MongoDB connection string.
3. Set `CLIENT_URL` to the exact HTTPS origin of the Netlify site. Multiple comma-separated origins are supported if needed.
4. Render generates `JWT_SECRET` for the service through the Blueprint.
5. Wait for the Render health check at `/api/health` to pass.

Deploy Netlify first so its site origin is available when configuring `CLIENT_URL`. After both services are deployed, verify account registration, sign-in, and creating skills and goals from the site.

## Local development

The backend reads `MONGODB_URI` from `Backend/.env`. In non-production mode, it generates a temporary signing key if `JWT_SECRET` is absent; sessions signed with that temporary key won't survive a backend restart.
