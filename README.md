# Real-time Chat Application

A beautiful real-time chat application built with Next.js, Node.js, and Socket.io.

## 🚀 Live Demo

[View Live Application](https://your-app-name.herokuapp.com)

## Features

- Real-time messaging with Socket.io
- User identification and online status
- Message history with timestamps
- Online users list with avatars
- Typing indicators
- Responsive design
- Modern UI with smooth animations

## 🛠️ Tech Stack

- **Frontend**: Next.js 13, React, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Socket.io
- **Real-time**: Socket.io for bidirectional communication
- **Deployment**: Heroku, Vercel, or any Node.js hosting platform

## Getting Started

### Development

To run both the Socket.io server and Next.js app simultaneously:

```bash
npm run dev:all
```

### Manual Setup

1. Start the Socket.io server:
```bash
npm run server
```

2. In a new terminal, start the Next.js app:
```bash
npm run dev
```

The chat application will be available at `http://localhost:3000`
The Socket.io server runs on `http://localhost:3001`

## 🚀 Deployment

### Deploy to Heroku

1. **Create a Heroku account** at [heroku.com](https://heroku.com)

2. **Install Heroku CLI**:
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

3. **Deploy your app**:
   ```bash
   # Login to Heroku
   heroku login
   
   # Create a new Heroku app
   heroku create your-chat-app-name
   
   # Deploy
   git add .
   git commit -m "Initial deployment"
   git push heroku main
   
   # Open your app
   heroku open
   ```

### Deploy to Vercel (Frontend only)

For frontend-only deployment, you'll need a separate backend service:

1. **Deploy to Vercel**:
   ```bash
   npm i -g vercel
   vercel --prod
   ```

2. **Deploy backend separately** (Railway, Render, or Heroku)

### Deploy to Render

1. **Connect your GitHub repository** to Render
2. **Create a new Web Service**
3. **Configure the service**:
   - **Build Command**: `npm run render-build`
   - **Start Command**: `npm run render-start`
   - **Environment Variables**:
     - `NODE_ENV=production`
     - `PORT=10000`
     - `CLIENT_URL=https://your-app-name.onrender.com`

4. **Deploy**: Render will automatically deploy on every push to main branch

**Alternative: Use render.yaml**
- The included `render.yaml` file provides Infrastructure as Code deployment
- Simply connect your repo and Render will use this configuration automatically

### Environment Variables

Set these environment variables in your deployment platform:

- `NODE_ENV=production`
- `PORT=3000` (or your preferred port)
- `CLIENT_URL=https://your-frontend-url.com` (for CORS)
- `RENDER_EXTERNAL_URL=https://your-app-name.onrender.com` (for Render)

## 📁 Project Structure

```
├── app/
│   ├── page.tsx          # Main chat interface
│   ├── layout.tsx        # App layout
│   └── globals.css       # Global styles
├── components/ui/        # shadcn/ui components
├── lib/
│   └── utils.ts          # Utility functions
├── server.js             # Socket.io server
├── package.json          # Dependencies and scripts
└── README.md            # Documentation
```

## How to Use

1. Open the application in your browser
2. Enter a username to join the chat
3. Start chatting with other users in real-time!
4. See who's online in the sidebar
5. Watch typing indicators when others are composing messages

## Architecture

- **Frontend**: Next.js 13 with React, Tailwind CSS, and shadcn/ui
- **Backend**: Node.js with Socket.io for real-time communication
- **Real-time Communication**: Socket.io for bidirectional communication