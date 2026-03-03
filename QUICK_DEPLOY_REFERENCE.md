# 🚀 QUICK DEPLOYMENT REFERENCE CARD

## RENDER BACKEND CONFIGURATION

**Service Type:** Web Service  
**Repository:** santhoshinikaleri/FUTURE_FS_02  
**Branch:** main  
**Root Directory:** `server` ⭐  
**Runtime:** Node  
**Build Command:** `npm install`  
**Start Command:** `npm start`  
**Instance:** Free  

### Environment Variables:
```
NODE_ENV=production
JWT_SECRET=minicrm_secure_jwt_key_2026
CORS_ORIGIN=*
PORT=5000
DB_HOST=aws.connect.psdb.cloud
DB_USER=[from PlanetScale]
DB_PASSWORD=[from PlanetScale]
DB_NAME=crm-database
DB_PORT=3306
```

---

## PLANETSCALE DATABASE

**URL:** https://planetscale.com  
**Database Name:** `crm-database`  
**Region:** AWS us-east-1  
**Plan:** Hobby (Free)  

**After Creating:**
1. Click "Connect"
2. Create password named "render-production"
3. Copy credentials to Render environment variables

---

## VERCEL FRONTEND CONFIGURATION

**Repository:** santhoshinikaleri/FUTURE_FS_02  
**Framework:** Create React App  
**Root Directory:** `client` ⭐  
**Build Command:** `npm run build`  
**Output Directory:** `build`  

### Environment Variable:
```
REACT_APP_API_URL=https://[YOUR-RENDER-URL].onrender.com/api
```
⚠️ Must end with `/api`

---

## DEPLOYMENT URLS

**PlanetScale:** https://planetscale.com  
**Render:** https://render.com  
**Vercel:** https://vercel.com  
**GitHub Repo:** https://github.com/santhoshinikaleri/FUTURE_FS_02  

---

## DEFAULT LOGIN CREDENTIALS

**Email:** admin@crm.com  
**Password:** admin123  

⚠️ Change after first login!

---

## SEED DATABASE COMMAND

After Render deployment, in Shell tab:
```bash
cd server
node seed.js
```

---

## TESTING CHECKLIST

- [ ] Backend URL accessible: `https://[backend].onrender.com`
- [ ] API health check: `https://[backend].onrender.com/` (should return JSON)
- [ ] Frontend loads: `https://[frontend].vercel.app`
- [ ] Login works with admin credentials
- [ ] Can create a lead
- [ ] Can edit a lead
- [ ] Can delete a lead
- [ ] Statistics update correctly

---

## COMMON ISSUES

**Can't connect to backend:**  
→ Check REACT_APP_API_URL ends with `/api`  
→ Wait 60 seconds (Render free tier wakes from sleep)

**Database error:**  
→ Verify PlanetScale credentials in Render  
→ Run seed.js in Render shell

**Login fails:**  
→ Check browser console (F12) for errors  
→ Verify backend logs in Render  
→ Make sure seed.js was run

---

## FINAL STEP: UPDATE CORS

After getting Vercel URL:
1. Go to Render → Environment
2. Edit CORS_ORIGIN
3. Change from `*` to: `https://your-app.vercel.app`
4. Save (auto-redeploys)

---

## YOUR LINKEDIN POST

**Live Demo:** https://[your-app].vercel.app  
**GitHub:** https://github.com/santhoshinikaleri/FUTURE_FS_02  
**Login:** admin@crm.com / admin123

---

**Questions?** See full guide: `DEPLOY_RENDER_VERCEL.md`

**Deployment Time:** ~15 minutes  
**Cost:** $0 (Free tier)  
