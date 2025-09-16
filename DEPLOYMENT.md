# Deployment Guide

This guide covers different ways to deploy your real-time chat application.


###  Render

**Automatic Deploy with render.yaml:**
1. Connect your GitHub repository to Render
2. Render will automatically detect the `render.yaml` file
3. Your app will deploy automatically

**Manual Setup:**
1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Configure:
   - **Build Command**: `npm run render-build`
   - **Start Command**: `npm run render-start`
   - **Environment Variables**:
     - `NODE_ENV=production`
     - `PORT=10000`
     - `CLIENT_URL=https://your-app-name.onrender.com`

**Render Features:**
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Custom domains
- ✅ Auto-deploy on git push
- ✅ Built-in monitoring

## 🔧 Environment Configuration

### Production Environment Variables

```bash
NODE_ENV=production
PORT=3000
CLIENT_URL=https://your-app-domain.com
RENDER_EXTERNAL_URL=https://your-app-name.onrender.com
```

### Local Development

```bash
NODE_ENV=development
PORT=3001
CLIENT_URL=http://localhost:3000
```

## 📱 Mobile Optimization

The app is fully responsive and optimized for:
- Mobile devices (320px - 768px)
- Tablets (768px - 1024px)  
- Desktop (1024px+)

## 🔒 Security Considerations

- CORS is configured for production domains
- Input validation on both client and server
- Rate limiting can be added for production use
- Consider adding authentication for private chats

## 📊 Performance Tips

- Messages are limited to last 100 for memory efficiency
- Typing indicators auto-clear after 1 second
- Socket connections are properly cleaned up on disconnect

## 🐛 Troubleshooting

### Common Issues:

1. **Socket connection fails in production:**
   - Check CORS configuration
   - Verify CLIENT_URL environment variable
   - For Render, ensure RENDER_EXTERNAL_URL is set

2. **App doesn't start on Heroku:**
   - Ensure `Procfile` is in root directory
   - Check that all dependencies are in `package.json`

3. **Real-time features not working:**
   - Verify Socket.io server is running
   - Check browser console for connection errors

### Debug Commands:

```bash
# Check Heroku logs
heroku logs --tail

# Test local production build
npm run build
npm run production

# Test Render build locally
npm run render-build
npm run render-start
```

## 📈 Scaling Considerations

For high-traffic applications, consider:
- Redis adapter for Socket.io clustering
- Load balancing with sticky sessions
- Database integration for message persistence
- CDN for static assets