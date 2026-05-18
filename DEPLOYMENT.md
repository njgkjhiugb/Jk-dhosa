# JK Spicy Dosa Cafe - Deployment Guide

Welcome to your premium restaurant website! This guide will help you set up and launch your site.

## 1. Local Development
```bash
npm install
npm run dev
```

## 2. Firebase Setup (Required for Admin Panel)
The admin panel requires Firebase for authentication and database management.
1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project named "JK Spicy Dosa Cafe".
3. Enable **Firestore Database** and **Authentication** (Email/Password).
4. Create a web app in your Firebase project.
5. In the AI Studio UI, click the **Firebase icon** and enter your config or accept the invitation.
6. The app will automatically generate `firebase-applet-config.json`.

### Create Admin Account
1. Go to Firebase Authentication -> Users.
2. Add a user: `owner@jkcafe.com` (or your email) with a strong password.

## 3. SEO & Branding
- **Logo**: Upload your `logo.png` to the `public/` folder to replace the placeholder.
- **Custom Domain**: Connect your domain (e.g., `jkspicydosa.com`) via Vercel or your hosting provider.

## 4. CMS Usage
- **Admin Panel**: Visit `/admin` to log in.
- **Manage Menu**: Add, edit, or remove dishes instantly.
- **Gallery**: Showcase your cinematic food photography.
- **Reviews**: Approve or hide customer feedback.

## 5. Deployment (Vercel)
1. Push this code to GitHub.
2. Connect your repository to [Vercel](https://vercel.com).
3. Vercel will automatically detect the Vite setup.
4. Add your Firebase environment variables if needed, though they are usually bundled.

---
Developed by AI Coding Assistant
