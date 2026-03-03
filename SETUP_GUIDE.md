# 🚀 Quick Setup Guide - Mini CRM

Follow these simple steps to get your Mini CRM up and running!

## Step 1: Prerequisites Check ✅

Make sure you have these installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js)

Check versions:
```bash
node --version
npm --version
mongod --version
```

## Step 2: Install All Dependencies 📦

From the root directory (`mini-crm/`), run:

```bash
npm run install-all
```

This will install dependencies for both frontend and backend.

**Or install separately:**

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

## Step 3: Configure Environment Variables 🔧

1. Navigate to `server/.env` file
2. Update the MongoDB connection string:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/mini-crm
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-crm
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

⚠️ **Important**: Change `JWT_SECRET` to a secure random string!

## Step 4: Start MongoDB 🗄️

**If using Local MongoDB:**

Open a new terminal and run:
```bash
mongod
```

Leave this terminal running.

**If using MongoDB Atlas:**
Skip this step - your database is already hosted in the cloud.

## Step 5: Run the Application 🎉

From the root directory, run:

```bash
npm run dev
```

This starts both:
- **Backend Server** on `http://localhost:5000`
- **Frontend Client** on `http://localhost:3000`

Your browser should automatically open to `http://localhost:3000`

## Step 6: Create Your Admin Account 👤

1. You'll see the login page
2. Click on **"Register"** link
3. Fill in your details:
   - Full Name
   - Email Address
   - Password (minimum 6 characters)
4. Click **"Create Account"**
5. You're automatically logged in!

## Step 7: Start Managing Leads! 🎯

Now you can:
- ➕ Add new leads
- 👁️ View lead details
- 📝 Update lead status
- 🔍 Search and filter leads
- 📊 View statistics

## Troubleshooting 🔧

### Issue: MongoDB connection error
```
MongoNetworkError: connect ECONNREFUSED
```
**Solution**: Make sure MongoDB is running (`mongod` command)

### Issue: Port 5000 already in use
```
Error: listen EADDRINUSE :::5000
```
**Solution**: Change PORT in `.env` file to 5001 or kill the process:

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### Issue: React app doesn't start
```
Module not found
```
**Solution**: Delete `node_modules` and reinstall:
```bash
cd client
rm -rf node_modules
npm install
```

### Issue: Cannot find server modules
**Solution**: Same as above, but in server directory:
```bash
cd server
rm -rf node_modules
npm install
```

## Quick Commands Reference 📋

| Task | Command |
|------|---------|
| Install all dependencies | `npm run install-all` |
| Run both client & server | `npm run dev` |
| Run only backend | `cd server && npm run dev` |
| Run only frontend | `cd client && npm start` |
| Build for production | `npm run build` |

## Default Login (After Registration) 🔐

After you register, use those credentials to login.

**Example:**
- Email: `admin@example.com`
- Password: `password123`

## What's Next? 🚀

1. **Add Leads**: Click "Add New Lead" button
2. **Test Features**: Try searching, filtering, and updating statuses
3. **Customize**: Edit colors in CSS files
4. **Deploy**: Follow deployment guide in README.md

## Need Help? 💡

- Check the full **README.md** for detailed documentation
- Review API endpoints in **README.md**
- Check error messages in browser console (F12)
- Check server logs in terminal

---

**Congratulations! 🎉 Your Mini CRM is ready to use!**

Happy lead managing! 📊✨
