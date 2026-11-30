# Online Quiz Application

A beginner-friendly full-stack mini project using React (Vite), Node.js, Express, and MongoDB.

## Features
- View multiple-choice questions
- Select answers and submit the quiz
- Get score and percentage
- Save quiz results to MongoDB
- View recent quiz results
- Ready for GitHub, Vercel, Render, and MongoDB Atlas deployment

## Requirements
- Node.js 18+
- MongoDB local or MongoDB Atlas account

## 1. Run the backend
Open a terminal in `backend`:

```bash
npm install
cp .env.example .env
```

Edit `backend/.env` and set `MONGO_URI` to your MongoDB connection string.

```bash
npm run seed
npm run dev
```

Backend runs at `http://localhost:5000`.

## 2. Run the frontend
Open another terminal in `frontend`:

```bash
npm install
cp .env.example .env
npm run dev
```

Frontend runs at the URL shown by Vite, usually `http://localhost:5173`.

## GitHub
From the project root:

```bash
git init
git add .
git commit -m "Initial online quiz app"
```

Create a GitHub repository, then connect and push:

```bash
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploy backend to Render
- Create a Render Web Service from your GitHub repository.
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variables:
  - `MONGO_URI` = your Atlas connection string
  - `CLIENT_URL` = your deployed Vercel URL
  - `NODE_ENV` = `production`

## Deploy frontend to Vercel
- Import the GitHub repository.
- Root Directory: `frontend`
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Add environment variable:
  - `VITE_API_URL` = your Render backend URL (example: `https://your-service.onrender.com`)

Redeploy after adding environment variables.

## Important
Never commit `.env` files or share your MongoDB password. `.gitignore` excludes them.
