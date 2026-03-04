# 🎯 DEPLOYMENT CHECKLIST (Printable)

Print this page and check off items as you complete each step!

---

## PHASE 1: FREESQLDATABASE (Database) ⏱️ 10-15 min

### Account Setup
- [ ] Go to https://www.freesqldatabase.com
- [ ] Click "Sign Up"
- [ ] Create account (email or GitHub)
- [ ] Verify email if needed
- [ ] Login to dashboard

### Create Database
- [ ] Click "Create New Database"
- [ ] Select MySQL
- [ ] Database Name: `mini_crm`
- [ ] Username: `crm_admin`
- [ ] Password: (strong password)
- [ ] Click "Create Database"
- [ ] Wait for creation (usually instant)

### Save Credentials
```
Saved to: _______________________

Host:      sql___.freesqldatabase.com
Port:      3306
Database:  mini_crm
User:      crm_admin
Password:  ___________________
```

### Create Tables
- [ ] Click "phpMyAdmin"
- [ ] Left sidebar: click `mini_crm`
- [ ] Top menu: click "SQL"
- [ ] Copy SQL from FREESQL_SETUP.md
- [ ] Paste in SQL box
- [ ] Click "Go"
- [ ] Check: success message
- [ ] Verify tables created: Admins, Leads

### Status Check
- [ ] Admins table visible ✓
- [ ] Leads table visible ✓
- [ ] Can see columns in each table ✓

**✅ PHASE 1 COMPLETE** when all above are checked!

---

## PHASE 2: RENDER (Backend) ⏱️ 20-25 min

### GitHub Preparation
- [ ] Open terminal in CRM folder
- [ ] Run: `git add .`
- [ ] Run: `git commit -m "Prepare for deployment"`
- [ ] Run: `git push origin main`
- [ ] Verify on GitHub.com - changes visible

### Render Account
- [ ] Go to https://render.com
- [ ] Click "Sign Up"
- [ ] Choose "Sign up with GitHub"
- [ ] Authorize GitHub
- [ ] Complete account setup

### Deploy Backend Service
- [ ] Click "New +" button
- [ ] Select "Web Service"
- [ ] Click "Connect account" (if needed)
- [ ] Select CRM repository
- [ ] Click "Connect"

### Configure Deployment
```
Name:                mini-crm-api
Runtime:             Node
Build Command:       cd server && npm install
Start Command:       cd server && node server.js
Instance Type:       Free
```
- [ ] All above filled correctly
- [ ] Click "Create Web Service"
- [ ] Watch build logs (2-3 minutes)
- [ ] Status turns Green/Live

### Add Environment Variables
While build is running:
```
Variable 1:
  Name:  NODE_ENV
  Value: production

Variable 2:
  Name:  PORT
  Value: 5000

Variable 3:
  Name:  DB_HOST
  Value: sql__.freesqldatabase.com

Variable 4:
  Name:  DB_PORT
  Value: 3306

Variable 5:
  Name:  DB_NAME
  Value: mini_crm

Variable 6:
  Name:  DB_USER
  Value: crm_admin

Variable 7:
  Name:  DB_PASSWORD
  Value: ________________

Variable 8:
  Name:  JWT_SECRET
  Value: secret-key-12345

Variable 9:
  Name:  CORS_ORIGIN
  Value: (LEAVE EMPTY FOR NOW)
```

- [ ] All 9 variables added
- [ ] Render auto-redeploys after each

### Verify Backend Launch
- [ ] Look in Logs tab
- [ ] Find: `✅ MySQL Database connected successfully`
- [ ] Status: LIVE (green)

### Test Backend
- [ ] Copy backend URL from Render
- [ ] Open in browser: `https://mini-crm-api.onrender.com/`
- [ ] Check response: `{"message":"Mini CRM API is running with MySQL"}`

### Save Backend URL
```
Backend URL: https://mini-crm-api.onrender.com

(Copy this - needed for Vercel setup!)
```

**✅ PHASE 2 COMPLETE** when backend responds with message!

---

## PHASE 3: VERCEL (Frontend) ⏱️ 15-20 min

### Vercel Account
- [ ] Go to https://vercel.com
- [ ] Click "Sign Up"
- [ ] Choose "Continue with GitHub"
- [ ] Authorize GitHub
- [ ] Complete setup

### Import Project
- [ ] Click "New Project"
- [ ] Click "Import Git Repository"
- [ ] Search and select CRM repository
- [ ] Click "Import"

### Configure Deployment
```
Project Name:        mini-crm
Framework:           Create React App
Root Directory:      client/          ← IMPORTANT!
Build Command:       npm run build
Output Directory:    build
Install Command:     npm install
```

- [ ] Root Directory set to: `client/`
- [ ] All commands match above
- [ ] Continue to environment variables

### Add Environment Variable
```
Name:   REACT_APP_API_URL
Value:  https://mini-crm-api.onrender.com/api
        (Use your Backend URL from Phase 2)
```

- [ ] Variable added correctly
- [ ] Click "Deploy"

### Wait for Deployment
- [ ] Building starts (shows progress)
- [ ] Build completes (2-3 minutes)
- [ ] See "Congratulations" message
- [ ] Copy your Vercel URL

### Save Frontend URL
```
Frontend URL: https://your-project.vercel.app

(Copy this - needed for CORS update!)
```

### Test Frontend Loads
- [ ] Open your Vercel URL
- [ ] Login page should display
- [ ] No errors in console (F12)
- [ ] Page is styled correctly (CSS loaded)

**✅ PHASE 3 COMPLETE** when frontend loads at Vercel URL!

---

## PHASE 4: UPDATE CORS & FINAL SETUP ⏱️ 5-10 min

### Update Backend CORS
- [ ] Go back to Render dashboard
- [ ] Click mini-crm-api service
- [ ] Go to Settings tab
- [ ] Find CORS_ORIGIN variable
- [ ] Update value:
  ```
  CORS_ORIGIN=https://your-project.vercel.app
  ```
  (Use exact URL from Phase 3, no trailing slash)
- [ ] Save - Render auto-redeploys
- [ ] Wait 1-2 minutes for redeploy

### Verify Backend is Live
- [ ] Open: https://mini-crm-api.onrender.com/
- [ ] Verify response still shows
- [ ] Status: LIVE in Render

**✅ PHASE 4 COMPLETE** when CORS updated and backend still works!

---

## PHASE 5: END-TO-END TESTING ⏱️ 10-15 min

### Open Frontend
- [ ] Open your Vercel URL
- [ ] Verify page loads
- [ ] No console errors

### Test Sign Up
- [ ] Click "Create Account" button
- [ ] Enter:
  ```
  Name: Test User
  Email: test@example.com
  Password: TestPass123!
  ```
- [ ] Click "Create Account"
- [ ] Should redirect to dashboard

### Test Dashboard
- [ ] Dashboard displays
- [ ] See stats cards (Total, New, etc)
- [ ] See empty leads table

### Test Add Lead
- [ ] Click "Add Lead" button
- [ ] Fill in:
  ```
  Name: John Doe
  Email: john@example.com
  Phone: 555-0123
  Company: Tech Corp
  Status: New
  ```
- [ ] Click "Add Lead"
- [ ] Lead appears in table
- [ ] See success toast message

### Test Edit Lead
- [ ] Click on lead in table
- [ ] Click "Edit" button
- [ ] Change status to "Contacted"
- [ ] Save changes
- [ ] Verify status updated

### Test Delete Lead
- [ ] Create another test lead
- [ ] Click on it
- [ ] Click "Delete" button
- [ ] Confirm deletion
- [ ] Lead removed from table

### Test Logout & Login
- [ ] Click "Logout" button
- [ ] Returns to login page
- [ ] Login with credentials:
  ```
  Email: test@example.com
  Password: TestPass123!
  ```
- [ ] Successfully logged in to dashboard

**✅ PHASE 5 COMPLETE** when all tests pass!

---

## 🎉 FINAL SUCCESS CHECKLIST

### All Systems Go? ✅
- [ ] FreeSQLDatabase has database & tables
- [ ] Render backend is LIVE
- [ ] Backend URL responds correctly
- [ ] Vercel frontend is LIVE
- [ ] Frontend loads at Vercel URL
- [ ] Sign up works
- [ ] Login works
- [ ] All CRUD operations work (Add/Edit/Delete)
- [ ] Logout works

### Your Live URLs:
```
Frontend: https://your-project.vercel.app
Backend:  https://mini-crm-api.onrender.com
```

---

## 🔧 IF SOMETHING FAILS

### Check These First:
1. Render Logs
   - Render dashboard → your service → Logs tab
   - Look for database connection errors

2. Browser Console
   - Frontend URL → right-click → Inspect
   - Console tab → look for error messages

3. Database Status
   - FreeSQLDatabase dashboard
   - Verify database shows as active
   - Verify tables exist

4. Environment Variables
   - Render: verify all 9 variables set correctly
   - Vercel: verify REACT_APP_API_URL set
   - No typos, no extra spaces

### Then Read:
- DATABASE_TROUBLESHOOTING.md (if database issue)
- LIVE_DEPLOYMENT_GUIDE.md (for complete help)
- STEP_BY_STEP_DEPLOYMENT.md (for detailed steps)

---

**🎊 CONGRATULATIONS! Your CRM is now LIVE! 🎊**

Your application is deployed and ready to use!

Next steps:
- Share your frontend URL with users
- Create accounts for team members
- Start managing leads!
- Monitor service logs occasionally
- Upgrade to paid plans if needed later

---

**Print this checklist and have it ready during deployment!**
