# CRM Application - Public URL Setup

## 🌐 Live Public URLs

Your CRM application is now accessible via these public URLs:

### Frontend (React App)
- **URL**: Check the window titled "Frontend Tunnel" or run `start-frontend-tunnel.bat`
- **Local**: http://localhost:3000
- **Port**: 3000

### Backend API (Express Server)
- **URL**: Check the window titled "Backend Tunnel" or run `start-backend-tunnel.bat`
- **Local**: http://localhost:5000
- **Port**: 5000

## 📋 How to Use

1. **Make sure your app is running**:
   - Run `quick-start.bat` to start both server and client
   - Or manually: `npm run dev` from the root directory

2. **Generate Public URLs**:
   - Double-click `start-frontend-tunnel.bat` for frontend URL
   - Double-click `start-backend-tunnel.bat` for backend URL
   - Keep these windows open to maintain the tunnels

3. **Access your application**:
   - Open the frontend URL in your browser
   - The frontend will automatically connect to localhost:5000 backend
   - Share the frontend URL with others to let them access your CRM

## 🔧 Important Notes

- **Tunnels are temporary**: They close when you close the terminal window
- **First-time visit**: localtunnel may show a security page - click "Continue"
- **New URLs each time**: Each tunnel session generates a new random URL
- **Keep terminals open**: Don't close the tunnel windows while sharing

## 🔄 Updating Backend URL

If you need the frontend to use the public backend URL instead of localhost:

1. Update `client/src` files to use the public backend URL
2. Or keep it as is if testing with local database

## 🛑 Stopping the Tunnels

- Close the tunnel terminal windows
- Or press `Ctrl+C` in each tunnel window

## 🚀 Alternative: Deploy Permanently

For a permanent public URL, consider deploying to:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Railway, Render, Heroku
- **Database**: Railway, PlanetScale, AWS RDS

---
Generated on: March 3, 2026
