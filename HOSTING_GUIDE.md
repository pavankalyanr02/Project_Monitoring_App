# PAIMANA Project Monitoring System — Complete Hosting Guide

This guide covers everything you need to deploy and host the **PAIMANA Project Monitoring Platform** (React Frontend + FastAPI Backend + PostgreSQL Database + ML Models).

---

## Architecture Overview

| Tier | Technology | Hosting Options |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS, Leaflet Maps | **Vercel**, **Render Static Site**, **Netlify** |
| **Backend** | Python 3.11, FastAPI, Uvicorn, Scikit-Learn | **Render Web Service**, **Railway**, **Fly.io** |
| **Database** | PostgreSQL (`paimana_db`) | **Neon.tech**, **Supabase**, **Render PostgreSQL** |
| **All-in-One** | Docker & Docker Compose | **DigitalOcean Droplet**, **AWS EC2**, **GCP**, **VPS** |

---

## Pre-Deployment: Push Your Code to GitHub

Make sure your latest code (including the backend, frontend, and production ML models) is pushed to a GitHub repository:

```bash
git add .
git commit -m "Prepare production deployment with PostgreSQL, ML models, and Docker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/PAIMANA_Project_Monitoring.git
git push -u origin main
```

> [!NOTE]
> `.gitignore` has been pre-configured to allow `*_production.joblib` models to be committed, so your trained risk models deploy automatically without needing re-training.

---

## Method 1: Free Cloud Deployment (Vercel + Render + Neon) — Recommended

This method provides 100% free hosting with zero server maintenance:

### Step 1: Create a Free PostgreSQL Database on Neon or Supabase
1. Go to **[Neon.tech](https://neon.tech)** (or **[Supabase.com](https://supabase.com)**) and sign up for free.
2. Click **Create Project**, name it `paimana-db`.
3. Copy the provided **Connection String** (Postgres URL):
   ```
   postgresql://username:password@ep-cool-fog-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

---

### Step 2: Deploy Backend on Render (Free Web Service)
1. Go to **[Render.com](https://render.com)** and sign in with your GitHub account.
2. Click **New +** → **Web Service**.
3. Select your GitHub repository.
4. Configure the settings:
   - **Name**: `paimana-backend`
   - **Region**: Oregon (or nearest to you)
   - **Root Directory**: `backend`
   - **Environment**: `Python`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Plan**: `Free`
5. Under **Environment Variables**, add:
   - `DATABASE_URL`: *(paste the Neon or Supabase connection string from Step 1)*
   - `SECRET_KEY`: `paimana_super_secret_jwt_key_production_2026`
   - `CORS_ORIGINS`: `*`
   - `ENVIRONMENT`: `production`
6. Click **Create Web Service**.
7. Render will build and deploy your backend. Once live, note down your backend URL (e.g. `https://paimana-backend.onrender.com`).
   - The backend automatically creates all PostgreSQL tables and seeds default users (including Admin Rahul) on first startup!

---

### Step 3: Deploy Frontend on Vercel (Free)
1. Go to **[Vercel.com](https://vercel.com)** and sign in with GitHub.
2. Click **Add New...** → **Project**.
3. Import your GitHub repository.
4. Configure Project:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click *Edit* and choose `frontend`.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Under **Environment Variables**, add:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://paimana-backend.onrender.com/api` *(replace with your Render backend URL)*
6. Click **Deploy**.
7. Vercel will build and launch your frontend with global CDN and SSL in under 1 minute!

---

## Method 2: 1-Click Blueprint Deployment on Render (`render.yaml`)

We have created a [`render.yaml`](./render.yaml) blueprint file in the project root that defines the Database, Backend, and Frontend in one file:

1. Push the code to GitHub.
2. Go to **[Render.com Dashboard](https://dashboard.render.com)**.
3. Click **New +** → **Blueprint**.
4. Connect your GitHub repository.
5. Render will automatically detect `render.yaml` and configure:
   - Managed PostgreSQL database (`paimana-db`)
   - FastAPI Backend Web Service (`paimana-backend`)
   - React Frontend Static Site (`paimana-frontend`)
6. Click **Apply** and Render handles everything automatically!

---

## Method 3: 1-Click Docker Compose (Self-Hosted on Any VPS / Cloud Server)

If you have a Linux VPS (DigitalOcean Droplet, AWS EC2, GCP, Hetzner, Linode, Ubuntu VM):

### 1. Install Docker & Docker Compose on your server
```bash
sudo apt update
sudo apt install -y docker.io docker-compose-v2
sudo systemctl enable docker
sudo systemctl start docker
```

### 2. Clone Repository & Run
```bash
git clone https://github.com/YOUR_USERNAME/PAIMANA_Project_Monitoring.git
cd PAIMANA_Project_Monitoring

# Launch PostgreSQL, Backend, and Frontend (with Nginx reverse proxy)
docker compose up -d --build
```

### 3. Verification
- Open your browser and navigate to your server's IP address: `http://YOUR_SERVER_IP`
- Frontend is served on port `80` with Nginx reverse proxying `/api` requests directly to FastAPI!

---

## Default Production Logins

Once hosted, you can immediately log in with any of these pre-seeded accounts:

| Email | Password | Role | Permissions |
| :--- | :--- | :--- | :--- |
| `rahul01032005@gmail.com` | `admin123` | **Admin** | Full Admin privileges (Add, Edit, Delete, Risk ML) |
| `admin@example.com` | `admin123` | **Admin** | Full Admin privileges |
| `pm@example.com` | `pm123` | **Project Manager** | Create & update projects |
| `viewer@example.com` | `viewer123` | **Viewer** | Read-only dashboards and analytics |
