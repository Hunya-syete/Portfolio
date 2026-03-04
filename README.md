# Portfolio Website (Next.js + Tailwind + Laravel + Firebase + Vercel)

This repository contains a portfolio website scaffold that uses:

- **Next.js** for the frontend
- **Tailwind CSS** for styling
- **Laravel** scaffold (`backend/laravel`) for API endpoints
- **Firebase** client setup for Firestore integration
- **Vercel** as the deployment target for the frontend

## Personalize with your resume details

Update `data/resume.ts` with your real details from your resume:
- Name, title, location, email
- Summary
- Experience, skills, projects, education

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import project in Vercel.
3. Add Firebase environment variables from `.env.example`.
4. Deploy.
