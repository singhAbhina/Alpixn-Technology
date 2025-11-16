# Next.js Hero Page

A modern Next.js application featuring a hero section with navigation, crypto-themed background pattern, and animated logo strip.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- **Navigation Bar**: Responsive navigation with logo, menu items, and contact button
- **Hero Section**: Dark blue background with crypto/blockchain pattern overlay
- **CTA Buttons**: Two call-to-action buttons (Get Started and Book a Call)
- **Animated Logo Strip**: Scrolling logo strip at the bottom
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (for icons)

## Deployment on Render

This project is configured for deployment on Render. Follow these steps:

### Option 1: Using Render Dashboard (Recommended)

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** and select **"Web Service"**
3. Connect your GitHub account and select the repository: `singhAbhina/Alpixn-Technology`
4. Configure the service:
   - **Name**: `alpixn-technology` (or any name you prefer)
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Choose Free or Starter plan
5. Click **"Create Web Service"**
6. Render will automatically build and deploy your application

### Option 2: Using render.yaml (Blueprints)

The project includes a `render.yaml` file for easy deployment:

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** and select **"Blueprint"**
3. Connect your GitHub repository: `singhAbhina/Alpixn-Technology`
4. Render will automatically detect the `render.yaml` file and configure the service
5. Click **"Apply"** to deploy

### Environment Variables

No environment variables are required for basic deployment. The application will work out of the box.

### After Deployment

Once deployed, Render will provide you with a URL like:
`https://alpixn-technology.onrender.com`

Your application will automatically rebuild and redeploy whenever you push changes to the `main` branch.

## Repository

GitHub: [https://github.com/singhAbhina/Alpixn-Technology](https://github.com/singhAbhina/Alpixn-Technology)

