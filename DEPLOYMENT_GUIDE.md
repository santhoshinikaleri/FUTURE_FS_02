# Deployment Guide - Permanent Public URLs

## 🚀 Get Your Permanent CRM URLs

Follow these steps to deploy your CRM application and get permanent shareable URLs for LinkedIn.

---

## Option 1: Quick Deploy (Recommended) 🎯

### A. Deploy Backend to Railway

1. **Go to [Railway.app](https://railway.app)**
   - Sign up with GitHub (free)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account and select your CRM repository

2. **Add MySQL Database**
   - In your Railway project, click "+ New"
   - Select "Database" > "MySQL"
   - Railway will automatically provision a MySQL database

3. **Configure Environment Variables**
   - Click on your service > "Variables" tab
   - Add these variables:
     ```
     PORT=5000
     NODE_ENV=production
     JWT_SECRET=your_super_secure_secret_key_here
     DB_HOST=${{MYSQLHOST}}
     DB_USER=${{MYSQLUSER}}
     DB_PASSWORD=${{MYSQLPASSWORD}}
     DB_NAME=${{MYSQLDATABASE}}
     DB_PORT=${{MYSQLPORT}}
     CORS_ORIGIN=*
     ```
   - Railway auto-injects MySQL variables with `${{}}` syntax

4. **Set Root Directory**
   - Settings > "Root Directory" = `server`
   - This tells Railway to deploy from the server folder

5. **Deploy**
   - Railway auto-deploys on push
   - Get your URL: `https://your-app.up.railway.app`
   - Copy this URL - you'll need it for the frontend

### B. Deploy Frontend to Vercel

1. **Go to [Vercel.com](https://vercel.com)**
   - Sign up with GitHub (free)
   - Click "Add New" > "Project"
   - Import your CRM repository

2. **Configure Build Settings**
   - Framework Preset: `Create React App`
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`

3. **Add Environment Variable**
   - Go to "Environment Variables"
   - Add: `REACT_APP_API_URL` = `https://your-railway-backend-url.up.railway.app/api`
   - (Use the Railway URL from step A)

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your frontend URL: `https://your-crm.vercel.app`

### ✅ Done! Share Your URL on LinkedIn

**Your permanent CRM URL:** `https://your-crm.vercel.app`

---

## Option 2: Alternative - Render.com (Both Backend + Frontend)

### Deploy Backend to Render

1. **Go to [Render.com](https://render.com)**
   - Sign up (free)
   - Click "New +" > "Web Service"
   - Connect GitHub repo

2. **Configure Service**
   - Name: `crm-backend`
   - Root Directory: `server`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **Add Environment Variables** (same as Railway above)

4. **Add MySQL Database**
   - New + > PostgreSQL (free tier)
   - OR use external MySQL like [PlanetScale](https://planetscale.com) (free)

### Deploy Frontend to Render

1. **New + > "Static Site"**
   - Root Directory: `client`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`

2. **Add Environment Variable**
   - `REACT_APP_API_URL` = your backend URL

---

## Option 3: GitHub Pages (Frontend Only - Free Static Hosting)

If you want to keep database local but share the frontend:

1. **Update package.json in client folder:**
   ```json
   "homepage": "https://your-username.github.io/crm",
   ```

2. **Install gh-pages:**
   ```bash
   cd client
   npm install --save-dev gh-pages
   ```

3. **Add scripts to client/package.json:**
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages** in repository settings

---

## 🎯 Recommended Solution for LinkedIn

**Best Option:** Railway (Backend) + Vercel (Frontend)

- ✅ Free tier available
- ✅ Automatic SSL certificates  
- ✅ Professional URLs
- ✅ Auto-deploys on git push
- ✅ Built-in MySQL database
- ✅ Great for portfolio projects
- ✅ Easy to share on LinkedIn

**Your Final URLs:**
- Frontend: `https://your-crm.vercel.app`
- Backend API: `https://your-crm.up.railway.app`

---

## 📝 Quick Checklist

Before deploying:
- [ ] Code pushed to GitHub
- [ ] Environment files configured (.env.example)
- [ ] Database schema ready (setup_database.sql)
- [ ] CORS configured for production domain
- [ ] API URLs using environment variables (✅ Already done!)

After deploying:
- [ ] Test login functionality
- [ ] Test creating/editing leads
- [ ] Verify database connection
- [ ] Share your awesome CRM on LinkedIn! 🎉

---

## 🆘 Need Help?

1. **Database connection issues**: Check environment variables match exactly
2. **CORS errors**: Update CORS_ORIGIN in backend .env
3. **Build fails**: Make sure Root Directory is set correctly
4. **API not connecting**: Verify REACT_APP_API_URL in frontend

---

## 💡 Pro Tips for LinkedIn

When sharing on LinkedIn:
1. Take screenshots of your CRM in action
2. Mention technologies used: React, Node.js, Express, MySQL
3. Highlight features: Authentication, Lead Management, Statistics
4. Share the live URL
5. Link your GitHub repository
6. Explain the problem it solves

**Example Post:**
> 🚀 Just deployed my Full-Stack CRM Application!
> 
> Built with React, Node.js, Express & MySQL
> Features: Lead management, authentication, real-time stats
> 
> 🔗 Live Demo: https://your-crm.vercel.app
> 💻 GitHub: https://github.com/your-username/crm
> 
> #WebDevelopment #FullStack #React #NodeJS #MySQL

---

Good luck with your deployment! 🚀
