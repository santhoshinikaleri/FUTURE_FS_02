# DEPLOYMENT ARCHITECTURE & REFERENCE

## System Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                           INTERNET                               │
└──────────────┬──────────────────────────────────┬─────────────────┘
               │                                  │
        ┌──────▼──────┐                    ┌──────▼──────┐
        │   VERCEL    │                    │   RENDER    │
        │  (Frontend) │                    │  (Backend)  │
        │             │                    │             │
        │  React App  │◄──────────────────►│  Node.js    │
        │  (Client)   │   HTTP/REST API    │  Express    │
        └──────┬──────┘    with JWT Auth   └──────┬──────┘
               │                                  │
               │     User Authentication          │
               │     Add/Edit/Delete Leads        │
               │                                  │
               └──────────────────┬───────────────┘
                                  │
                           ┌──────▼──────────────┐
                           │  FREESQLDATABASE    │
                           │ (Database - MySQL)  │
                           │                     │
                           │  Tables:            │
                           │  - Admins           │
                           │  - Leads            │
                           └─────────────────────┘
```

---

## Component Breakdown

### 1. Frontend (Vercel)
```
What:     React.js Single Page Application
Where:    Deployed on Vercel CDN
URL:      https://your-project.vercel.app
Hosted:   Global CDN (fast, worldwide access)
Cost:     Free tier available
Features:
  - Login/Registration
  - Dashboard
  - Lead Management (Add/Edit/Delete)
  - Real-time stats
  - Responsive design
```

### 2. Backend API (Render)
```
What:     Node.js Express Server
Where:    Render Web Service (always-on container)
URL:      https://mini-crm-api.onrender.com
Endpoints:
  - POST /api/auth/register     (Create account)
  - POST /api/auth/login         (User login)
  - GET  /api/leads              (Get all leads)
  - POST /api/leads              (Add lead)
  - PUT  /api/leads/:id          (Update lead)
  - DELETE /api/leads/:id        (Delete lead)
  - GET  /api/leads/stats        (Get statistics)
Authentication: JWT Tokens
Database: MySQL via Sequelize ORM
```

### 3. Database (FreeSQLDatabase)
```
What:     MySQL Relational Database
Where:    FreeSQLDatabase hosting
Host:     sql12.freesqldatabase.com (example)
Database: mini_crm
Tables:   Admins (users), Leads (CRM records)
Accessed: Only by backend (frontend never direct access)
Security: Credentials in backend environment variables
```

---

## Data Flow Example: Add New Lead

```
1. USER enters lead info in frontend
   ├─ Name, Email, Phone, Company, Status

2. FRONTEND sends HTTP POST request
   ├─ URL: https://mini-crm-api.onrender.com/api/leads
   ├─ Method: POST
   ├─ Headers: { Authorization: Bearer JWT_TOKEN }
   └─ Body: { name, email, phone, company, status }

3. BACKEND receives request
   ├─ Validates JWT token
   ├─ Verifies request data
   └─ Checks user is authenticated

4. BACKEND connects to DATABASE
   ├─ Connects to FreeSQLDatabase
   ├─ Inserts new record in Leads table
   └─ Sets adminId = current user's id

5. DATABASE returns success
   ├─ New lead record created
   ├─ Returns lead data with new ID

6. BACKEND sends response to FRONTEND
   ├─ Status: 201 Created
   ├─ Body: { id, name, email, ... }

7. FRONTEND displays new lead
   ├─ Updates UI
   ├─ Shows success toast notification
   └─ Refreshes lead list
```

---

## Environment Variables Reference

### Backend (Render) Environment Variables

```javascript
// Database Configuration
DB_HOST          "sql12.freesqldatabase.com"  // Your FreeSQL host
DB_PORT          "3306"                        // MySQL port
DB_NAME          "mini_crm"                    // Database name
DB_USER          "crm_admin"                   // DB username
DB_PASSWORD      "YourPassword123!"            // DB password

// Application Configuration
NODE_ENV         "production"                  // Environment
PORT             "5000"                        // Server port
JWT_SECRET       "random-secret-key-here"     // For token signing

// CORS Configuration
CORS_ORIGIN      "https://your-app.vercel.app"  // Frontend URL
                 // Allows frontend to call backend API
```

### Frontend (Vercel) Environment Variables

```
// API Configuration
REACT_APP_API_URL    "https://mini-crm-api.onrender.com/api"
                     // Points to your backend
                     // Used in all axios requests
```

---

## Request/Response Examples

### Login Request
```http
POST /api/auth/login HTTP/1.1
Host: mini-crm-api.onrender.com
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "Password123!"
}
```

### Login Response (Success)
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "id": 1,
  "email": "admin@example.com",
  "name": "Admin User"
}
```

### Get Leads Request
```http
GET /api/leads?status=New HTTP/1.1
Host: mini-crm-api.onrender.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

### Get Leads Response
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "555-0123",
      "company": "Tech Corp",
      "status": "New",
      "notes": "Interested in CRM",
      "createdAt": "2026-03-04T10:30:00Z"
    }
  ]
}
```

---

## Database Schema

### Admins Table
```
┌─────────────────────────────────────────────┐
│ Admins                                      │
├─────────────────────────────────────────────┤
│ id              INT PRIMARY KEY AUTO_INC    │
│ username        VARCHAR(255) UNIQUE         │
│ email           VARCHAR(255) UNIQUE         │
│ password        VARCHAR(255) HASHED         │
│ createdAt       TIMESTAMP DEFAULT NOW       │
│ updatedAt       TIMESTAMP ON UPDATE NOW     │
└─────────────────────────────────────────────┘
```

### Leads Table
```
┌─────────────────────────────────────────────┐
│ Leads                                       │
├─────────────────────────────────────────────┤
│ id              INT PRIMARY KEY AUTO_INC    │
│ name            VARCHAR(255)                │
│ email           VARCHAR(255)                │
│ phone           VARCHAR(20)                 │
│ company         VARCHAR(255)                │
│ status          VARCHAR(50) DEFAULT 'New'   │
│ notes           LONGTEXT                    │
│ adminId         INT FOREIGN KEY             │
│ createdAt       TIMESTAMP DEFAULT NOW       │
│ updatedAt       TIMESTAMP ON UPDATE NOW     │
└─────────────────────────────────────────────┘
       ↑ Links to Admins.id (one admin has many leads)
```

---

## Typical URLs After Deployment

```
Frontend:      https://mini-crm.vercel.app
Backend:       https://mini-crm-api.onrender.com
API Calls:     https://mini-crm-api.onrender.com/api/...
```

### Example URLs:
```
https://mini-crm.vercel.app/                      (Frontend home)
https://mini-crm-api.onrender.com/                (Backend health check)
https://mini-crm-api.onrender.com/api/auth/login  (Login endpoint)
https://mini-crm-api.onrender.com/api/leads       (Leads endpoint)
```

---

## Service Status Checks

### Check Frontend is Running
```
Open: https://your-app.vercel.app
Expect: Login page loads, no errors
```

### Check Backend API is Running
```
Open: https://mini-crm-api.onrender.com/
Expect: {"message":"Mini CRM API is running with MySQL"}
```

### Check Database Connection
```
Backend logs should show:
✅ MySQL Database connected successfully
✅ Database synchronized
```

---

## Cold Start Times (Free Tier)

Due to free tier limitations:

- **First Request:** May take 30-60 seconds (cold start)
- **Subsequent Requests:** ~200-500ms (normal)
- **After 15min Idle:** Next request is slow again

This is normal for free services. Premium tiers eliminate this.

---

## Deployment Cost Summary

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel | Unlimited builds, 100GB bandwidth | $0/month |
| Render | 750 hours/month + 5GB RAM | $0/month* |
| FreeSQLDatabase | 5GB storage, 1 database | $0/month* |

*Free tier limitations apply - upgrade for better performance

---

## File Structure After Deployment

```
Your GitHub Repository
├── client/                    → Frontend code (deployed to Vercel)
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── build/                 → Vercel uses this for deployment
│
├── server/                    → Backend code (deployed to Render)
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   ├── server.js
│   └── .env                   → NEVER commit this!
│
├── vercel.json                → Vercel config
├── render.yaml                → Render config (optional)
└── DEPLOYMENT_GUIDE.md        → This file
```

---

## Next Steps After Deployment

### Monitor Services
- Check Render logs regularly for errors
- Monitor Vercel deployments page
- Set up error notifications/alerts

### Update Code
```bash
git add .
git commit -m "Fix feature"
git push origin main
# Auto-deploys to Vercel & Render
```

### Scale Up
- Upgrade Render from free → Starter ($5/mo)
- Upgrade FreeSQLDatabase for more storage
- Add CDN cache rules in Vercel

---

**For step-by-step setup instructions, see: STEP_BY_STEP_DEPLOYMENT.md**
