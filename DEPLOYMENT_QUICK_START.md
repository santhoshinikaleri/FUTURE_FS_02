# QUICK DEPLOYMENT SUMMARY

## Your Live URLs After Deployment

```
Frontend (Vercel):  https://your-app.vercel.app
Backend (Render):   https://mini-crm-api.onrender.com
Database:           FreeSQLDatabase (MySQL)
```

## Pre-Deployment Checklist

### Services to Sign Up For
- [ ] GitHub Account (push your code)
- [ ] FreeSQLDatabase Account (https://www.freesqldatabase.com)
- [ ] Render Account (https://render.com) - sign with GitHub
- [ ] Vercel Account (https://vercel.com) - sign with GitHub

### Step-by-Step Setup

#### 1️⃣ DATABASE (FreeSQLDatabase) - 10 min
```
1. Sign up at https://www.freesqldatabase.com
2. Create new MySQL database named "mini_crm"
3. Save credentials:
   - Host: sql[X].freesqldatabase.com
   - Username: your_username
   - Password: your_password
4. Use phpMyAdmin to run the SQL script to create tables
```

#### 2️⃣ BACKEND (Render) - 15 min
```
1. Go to https://render.com → Sign with GitHub
2. Deploy new Web Service
3. Connect your GitHub repository
4. Build Command: cd server && npm install
5. Start Command: cd server && node server.js
6. Add Environment Variables:
   - DB_HOST: sql[X].freesqldatabase.com
   - DB_PORT: 3306
   - DB_NAME: mini_crm
   - DB_USER: your_username
   - DB_PASSWORD: your_password
   - CORS_ORIGIN: [leave empty for now, update after Vercel deployment]
   - JWT_SECRET: generate-a-random-string
7. Deploy and note your URL: https://mini-crm-api.onrender.com
```

#### 3️⃣ FRONTEND (Vercel) - 10 min
```
1. Go to https://vercel.com → Sign with GitHub
2. New Project → Import your GitHub repository
3. Framework: Create React App
4. Root Directory: client/
5. Build Command: npm run build
6. Output Directory: build
7. Add Environment Variable:
   - REACT_APP_API_URL: https://mini-crm-api.onrender.com/api
8. Deploy and note your URL: https://your-app.vercel.app
```

#### 4️⃣ UPDATE BACKEND CORS
```
1. Go back to Render dashboard
2. Open mini-crm-api service
3. Update CORS_ORIGIN = your_vercel_url (from step 3)
4. Redeploy
```

## Environment Variables Reference

### Backend (Render) - Set in Dashboard
```
NODE_ENV=production
PORT=5000
DB_HOST=sql12.freesqldatabase.com
DB_PORT=3306
DB_NAME=mini_crm
DB_USER=crm_admin
DB_PASSWORD=your_password_here
CORS_ORIGIN=https://your-app.vercel.app
JWT_SECRET=unique-secret-key-here
```

### Frontend (Vercel) - Set in Dashboard
```
REACT_APP_API_URL=https://mini-crm-api.onrender.com/api
```

## Testing After Deployment

```
1. Backend Health: https://mini-crm-api.onrender.com/
   Expected: {"message":"Mini CRM API is running with MySQL"}

2. Frontend Load: https://your-app.vercel.app
   Expected: Login page loads

3. User Journey:
   - Sign up new user
   - Login with credentials
   - Add/Edit/Delete leads
   - Logout
```

## Troubleshooting

### "Cannot connect to database"
→ Check DB credentials in Render environment variables
→ Verify FreeSQLDatabase account is active

### "CORS Error"
→ Update CORS_ORIGIN in Render to exact Vercel URL
→ Remove trailing slash from URL

### "Frontend blank page"
→ Check browser console (F12)
→ Verify REACT_APP_API_URL in Vercel matches Render URL
→ Check Network tab for API call failures

### "Backend won't start"
→ Check Render build logs for errors
→ Ensure all environment variables are set
→ Verify server/package.json has correct start command

---

For detailed step-by-step instructions, see: LIVE_DEPLOYMENT_GUIDE.md
