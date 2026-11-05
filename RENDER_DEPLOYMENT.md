# Deploying PrepAI on Render (Step-by-Step Guide)

PrepAI is fully configured for a **Single-Service Full-Stack Deployment** on Render's free tier. Both the Express backend (with Socket.io WebSockets) and the React Vite frontend are built and served from a single unified service.

---

## Option 1: 1-Click Blueprint Deployment (Recommended)

1. Push your latest code to GitHub:
   ```bash
   git add .
   git commit -m "Deployment ready for Render"
   git push -u origin main
   ```
2. Log in to [dashboard.render.com](https://dashboard.render.com).
3. Click **New +** in the top right and select **Blueprint**.
4. Connect your repository (`ankitpal20941-eng/PrepAI`).
5. Render will automatically read `render.yaml` and configure:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Auto-generated Secrets**: `JWT_SECRET`
6. Click **Apply**. Render will build the frontend, install dependencies, and launch your live application URL (e.g. `https://prepai-platform.onrender.com`).

---

## Option 2: Manual Web Service Deployment

If you prefer to configure the Web Service manually:

1. In the Render Dashboard, click **New +** → **Web Service**.
2. Connect your GitHub repository (`PrepAI`).
3. Fill in the following settings:
   - **Name**: `prepai` (or any name you choose)
   - **Region**: Choose the closest region (e.g. `Oregon (US West)` or `Singapore`)
   - **Branch**: `main`
   - **Root Directory**: *(Leave empty)*
   - **Runtime**: `Node`
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

4. In **Environment Variables** (under Advanced):
   | Key | Recommended Value | Note |
   |---|---|---|
   | `NODE_VERSION` | `20.18.0` | Node.js runtime version |
   | `NODE_ENV` | `production` | Enables production mode |
   | `JWT_SECRET` | *(Random 32+ char string)* | Or let PrepAI use default fallback |
   | `GROQ_API_KEY` | *(Your Groq Key, optional)* | For Real AI Doubt Tutor |
   | `GEMINI_API_KEY`| *(Your Gemini Key, optional)*| For Real AI Tutor fallback |

5. Click **Create Web Service**.

---

## Health Check & Verification
- Once deployed, you can verify your service status at:  
  `https://your-service-name.onrender.com/api/health`
- All client-side React routes (`/`, `/mock-tests`, `/ai-interview`, `/leaderboard`, `/planner`) will load seamlessly without 404 errors via Express 5 SPA fallback.
