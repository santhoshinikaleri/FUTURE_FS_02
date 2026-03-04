# Complete Live Deployment Guide
## Deploy CRM to FreeSQLDatabase + Render + Vercel

This guide provides step-by-step instructions to deploy your Mini CRM application with:
- **Database:** FreeSQLDatabase (MySQL)
- **Backend:** Render
- **Frontend:** Vercel

---

## ✅ Prerequisites

Before starting, ensure you have:
- [ ] GitHub account with your project repository
- [ ] Render account (https://render.com) - sign up with GitHub
- [ ] Vercel account (https://vercel.com) - sign up with GitHub
- [ ] FreeSQLDatabase account (https://www.freesqldatabase.com)
- [ ] Git installed locally
- [ ] Project pushed to GitHub repository

---

## PHASE 1: Database Setup on FreeSQLDatabase

### Step 1.1: Create FreeSQLDatabase Account
1. Go to https://www.freesqldatabase.com
2. Click **"Sign Up"** (or use your existing Google/GitHub account)
3. Verify your email
4. Login to your account

### Step 1.2: Create a New MySQL Database
1. In the FreeSQLDatabase dashboard, click **"Create New Database"**
2. Select **MySQL** as the database type
3. Enter database details:
   - **Database Name:** `mini_crm`
   - **Username:** Create a username (e.g., `crm_user`)
   - **Password:** Create a strong password (save this!)
4. Click **"Create Database"**
5. Wait for the database to be created (usually instant)

### Step 1.3: Get Your Database Connection Details
After creation, you'll see:
- **Host:** `sql[number].freesqldatabase.com` (e.g., `sql12.freesqldatabase.com`)
- **Port:** `3306` (MySQL default)
- **Database Name:** `mini_crm`
- **Username:** Your username
- **Password:** Your password

📝 **SAVE THESE DETAILS** - You'll need them for the backend configuration

### Step 1.4: Create Database Tables
1. In FreeSQLDatabase dashboard, find your database
2. Click **"phpMyAdmin"** to open the database manager
3. Click on your database name in the left sidebar
4. Go to **SQL** tab
5. Copy and paste the SQL script below, then click **Go**:

```sql
-- Create Admins table
CREATE TABLE IF NOT EXISTS Admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Leads table
CREATE TABLE IF NOT EXISTS Leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  status VARCHAR(50) DEFAULT 'New',
  notes TEXT,
  adminId INT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (adminId) REFERENCES Admins(id) ON DELETE CASCADE,
  INDEX idx_adminId (adminId),
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

6. Click **Go** - tables should be created successfully

---

## PHASE 2: Backend Deployment on Render

### Step 2.1: Prepare Your Backend for Deployment

1. **Update server.js** - Ensure it listens on all interfaces:
   ```javascript
   const PORT = process.env.PORT || 5000;
   app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
   });
   ```

2. **Create/Update render.yaml** in the root directory:
   ```yaml
   services:
     - type: web
       name: mini-crm-api
       runtime: node
       plan: free
       buildCommand: cd server && npm install
       startCommand: cd server && node server.js
       envVars:
         - key: NODE_ENV
           value: production
         - key: PORT
           value: 5000
         - key: DB_HOST
           value: YOUR_FREESQL_HOST
         - key: DB_PORT
           value: 3306
         - key: DB_NAME
           value: mini_crm
         - key: DB_USER
           value: YOUR_FREESQL_USER
         - key: DB_PASSWORD
           value: YOUR_FREESQL_PASSWORD
         - key: CORS_ORIGIN
           value: YOUR_VERCEL_FRONTEND_URL
         - key: JWT_SECRET
           value: your-secret-jwt-key-here
   ```

3. **Create .env file** (for reference, NOT to commit):
   ```
   NODE_ENV=production
   PORT=5000
   DB_HOST=sql12.freesqldatabase.com
   DB_PORT=3306
   DB_NAME=mini_crm
   DB_USER=crm_user
   DB_PASSWORD=your_password
   CORS_ORIGIN=https://your-vercel-url.vercel.app
   JWT_SECRET=your-very-secret-key-change-this
   ```

4. **Update server/package.json** scripts:
   ```json
   "scripts": {
     "start": "node server.js",
     "dev": "nodemon server.js"
   }
   ```

### Step 2.2: Push Updates to GitHub
```bash
git add .
git commit -m "Prepare for Render deployment"
git push origin main
```

### Step 2.3: Deploy to Render
1. Go to https://render.com and login with GitHub
2. Click **"New +"** → **"Web Service"**
3. Click **"Connect account"** and authorize GitHub
4. Select your **CRM repository**
5. Fill in the deployment form:
   - **Name:** `mini-crm-api`
   - **Environment:** `Node`
   - **Build Command:** `cd server && npm install`
   - **Start Command:** `cd server && node server.js`
   - **Instance Type:** `Free` (select this to stay free)

6. Click **"Create Web Service"**

### Step 2.4: Add Environment Variables to Render
1. In Render dashboard, go to your service **"Settings"**
2. Scroll to **"Environment"**
3. Add each variable (copy from render.yaml above):
   - `NODE_ENV` = `production`
   - `PORT` = `5000`
   - `DB_HOST` = `sql12.freesqldatabase.com` (your actual host)
   - `DB_PORT` = `3306`
   - `DB_NAME` = `mini_crm`
   - `DB_USER` = `crm_user` (your actual user)
   - `DB_PASSWORD` = `your_password` (your actual password)
   - `CORS_ORIGIN` = `https://your-vercel-app.vercel.app` (update after Vercel deployment)
   - `JWT_SECRET` = `generate-a-strong-secret-key`

4. Deployment will auto-start
5. Wait for build to complete (watch logs)
6. Once deployed, you'll see **"Live"** status
7. Copy your backend URL (e.g., `https://mini-crm-api.onrender.com`)

---

## PHASE 3: Frontend Deployment on Vercel

### Step 3.1: Prepare Frontend for Deployment

1. **Update client/.env.production** (create if doesn't exist):
   ```
   REACT_APP_API_URL=https://mini-crm-api.onrender.com/api
   ```

2. **Update client/src/App.js** - Ensure axios uses the environment variable:
   ```javascript
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
   
   // Use this for all API calls
   const response = await axios.get(`${API_BASE_URL}/leads`);
   ```

3. **Update all API calls** in your files to use the base URL:
   - Check: `client/src/pages/Login.js`
   - Check: `client/src/pages/Dashboard.js`
   - Check: `client/src/components/LeadModal.js`
   - Check: `client/src/components/AddLeadModal.js`

### Step 3.2: Update client/package.json
```json
{
  "name": "mini-crm-client",
  "version": "1.0.0",
  "private": true,
  "homepage": "./",
  "proxy": "http://localhost:5000",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "axios": "^1.5.1",
    "web-vitals": "^3.5.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "CI=false react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": ["react-app"]
  },
  "browserslist": {
    "production": [">0.2%", "not dead", "not op_mini all"],
    "development": ["last 1 chrome version", "last 1 firefox version", "last 1 safari version"]
  }
}
```

### Step 3.3: Create vercel.json (optional, but recommended)
```json
{
  "version": 2,
  "builds": [
    {
      "src": "client/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "client/build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "client/build/index.html"
    }
  ]
}
```

### Step 3.4: Push to GitHub
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### Step 3.5: Deploy to Vercel
1. Go to https://vercel.com and login with GitHub
2. Click **"New Project"**
3. Import your **GitHub repository** (CRM)
4. Select the repository and click **"Import"**
5. **Framework Preset:** Select **"Create React App"**
6. **Root Directory:** Change to `client/` (important!)
7. **Build Command:** `npm run build`
8. **Output Directory:** `build`
9. **Install Command:** `npm install`
10. Scroll to **"Environment Variables"**
11. Add variable:
    - **Name:** `REACT_APP_API_URL`
    - **Value:** `https://mini-crm-api.onrender.com/api` (your Render backend URL)
12. Click **"Deploy"**
13. Wait for deployment to complete
14. Copy your Vercel URL (e.g., `https://mini-crm.vercel.app`)

### Step 3.6: Update Backend CORS for Vercel
1. Go back to Render dashboard
2. Go to your **mini-crm-api** service → **Settings**
3. Update the `CORS_ORIGIN` environment variable:
   - Change to: `https://your-vercel-app.vercel.app`
4. Save changes (auto-redeploys)

---

## PHASE 4: Final Testing & Verification

### Step 4.1: Test Backend Connectivity
Open in browser:
```
https://mini-crm-api.onrender.com/
```
You should see: `{"message":"Mini CRM API is running with MySQL"}`

### Step 4.2: Test Database Connection
Check Render logs for any database connection errors:
1. Go to Render dashboard
2. Click on **mini-crm-api** service
3. View **Logs** tab
4. Look for: `✅ MySQL Database connected successfully`

### Step 4.3: Test Frontend
1. Open your Vercel URL: `https://your-vercel-app.vercel.app`
2. You should see the login page
3. Test login (if you don't have a user, create one first)

### Step 4.4: Create Test User (if needed)
Backend provides signup endpoint:
```
POST https://mini-crm-api.onrender.com/api/auth/signup
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@example.com",
  "password": "Password123!"
}
```

### Step 4.5: Full User Journey Test
1. ✅ Go to Vercel frontend
2. ✅ Sign up with email/password
3. ✅ Login
4. ✅ Browse dashboard
5. ✅ Add a lead
6. ✅ Edit a lead
7. ✅ Delete a lead
8. ✅ Logout and login again

---

## 🎉 Your Live URLs

After successful deployment:

- **Frontend (Vercel):** `https://your-vercel-app.vercel.app`
- **Backend API (Render):** `https://mini-crm-api.onrender.com`
- **Database:** FreeSQLDatabase (internal, accessed by backend only)

---

## 🔧 Troubleshooting

### Backend won't start - Database connection failed
- ✅ Verify FreeSQLDatabase credentials in Render environment variables
- ✅ Check database host/port/name are correct
- ✅ Ensure FreeSQLDatabase account is active

### Frontend shows blank page
- ✅ Check browser console for API errors
- ✅ Verify `REACT_APP_API_URL` is set in Vercel
- ✅ Check CORS_ORIGIN matches Vercel URL in Render

### CORS errors
- ✅ Update `CORS_ORIGIN` in Render to match your Vercel URL
- ✅ Verify it's the exact Vercel URL without trailing slash

### Free tier cold starts
- ✅ Render free tier may go inactive - requests will take 30sec on first call
- ✅ Keep-alive scripts can help: use external monitoring services
- ✅ Consider upgrading if you need better performance

---

## 📋 Deployment Checklist

- [ ] FreeSQLDatabase account created & database set up
- [ ] Tables created in FreeSQLDatabase
- [ ] Backend deployed to Render
- [ ] Environment variables set in Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set in Vercel
- [ ] CORS_ORIGIN updated in Render to Vercel URL
- [ ] Backend health check passed
- [ ] Frontend loads without errors
- [ ] Login/Signup works
- [ ] Database operations (add/edit/delete leads) work
- [ ] Full user journey tested

---

## 🚀 Next Steps

### For Updates
When you want to make changes:
```bash
# Make changes locally
git add .
git commit -m "Description of changes"
git push origin main

# Render & Vercel auto-deploy when you push to GitHub
```

### For Better Performance (Optional Upgrades)
- **Render:** Upgrade to Starter plan ($5/month) - stays awake 24/7
- **Vercel:** Pro plan ($20/month) - advanced features
- **FreeSQLDatabase:** Upgrade for more storage (free tier has 5GB limit)

---

**Happy Deploying! 🎉**
