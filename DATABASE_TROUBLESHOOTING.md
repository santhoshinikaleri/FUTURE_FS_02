# DATABASE TROUBLESHOOTING GUIDE

## Common Database Issues & Solutions

---

## ❌ Issue: "Cannot connect to database"

### Symptoms:
- Backend won't start
- Render logs show: `Unable to connect to MySQL database`
- Error: `ECONNREFUSED` or `Connection timeout`

### Solutions:

#### Check 1: Database Credentials
1. Go to FreeSQLDatabase dashboard
2. Verify database is **Active** (shows status)
3. Double-check credentials:
   - Host: `sql[X].freesqldatabase.com`
   - Port: `3306`
   - Database: `mini_crm`
   - User & Password exact match

#### Check 2: Update Render Environment Variables
1. Go to Render dashboard → mini-crm-api → Settings
2. Verify EACH variable exactly matches:
   ```
   DB_HOST=sql12.freesqldatabase.com (replace 12 with your number)
   DB_PORT=3306
   DB_NAME=mini_crm
   DB_USER=crm_admin (your exact username)
   DB_PASSWORD=YourPassword123! (your exact password)
   ```
3. No extra spaces or typos!
4. After updating, Render auto-redeploys

#### Check 3: Allow External Connections
1. FreeSQLDatabase allows connections from anywhere by default
2. If still failing, check FreeSQLDatabase firewall settings
3. Most free databases have this open already

#### Check 4: Restart Services
- Restart Render service: Click "Restart Instance" button
- Wait 2 minutes for connection to establish

---

## ❌ Issue: "Tables don't exist"

### Symptoms:
- Backend starts but crashes on lead operations
- Error: `Table 'mini_crm.Leads' doesn't exist`

### Solutions:

#### Check 1: Verify Tables Created
1. Go to FreeSQLDatabase phpMyAdmin
2. In left sidebar, click database `mini_crm`
3. You should see tables list:
   - Admins
   - Leads
4. If missing, tables weren't created

#### Check 2: Create Tables
1. Go to phpMyAdmin SQL tab
2. Copy SQL script from FREESQL_SETUP.md
3. Paste and click Go
4. Should see success messages

#### Check 3: Verify Schema
1. In phpMyAdmin, right-click on `Leads` table
2. Select "Structure"
3. Verify columns exist:
   - id, name, email, phone, company, status, notes, adminId, createdAt, updatedAt

If columns are missing, drop and recreate:
```sql
DROP TABLE Leads;
DROP TABLE Admins;
-- Then run full SQL script from FREESQL_SETUP.md
```

---

## ❌ Issue: "Can't create new admin/user"

### Symptoms:
- Sign up fails
- Error in backend logs
- No user in database

### Solutions:

#### Check 1: Admins Table Exists
1. Go to FreeSQLDatabase phpMyAdmin
2. Check Admins table exists
3. Check columns: id, username, email, password, createdAt, updatedAt

#### Check 2: Check Database Permissions
1. User permissions for INSERT/UPDATE/DELETE should be enabled
2. FreeSQLDatabase grants these by default

#### Check 3: Try Direct Database Insert
1. Go to phpMyAdmin
2. Click on Admins table
3. Click "Insert" tab
4. Manually add a test user to verify table works
5. If this fails, table has issues

---

## ❌ Issue: "Database connection drops intermittently"

### Symptoms:
- Works sometimes, fails other times
- "Lost connection to MySQL server"
- Random timeout errors

### Solutions:

#### Check 1: Connection Pool Configuration
- Backend is configured with connection pooling
- Should handle intermittent issues
- Rarely needs adjustment

#### Check 2: FreeSQLDatabase Limits
- Free tier may have connection limits
- Upgrade if needed for production
- Usually not an issue for small apps

#### Check 3: Network Stability
- Render and FreeSQLDatabase should have stable connection
- Reset Render service if persistent
- Check Free tier status on FreeSQLDatabase

---

## ✅ Testing Database Connection

### Manual Test: Connect Directly
1. Install MySQL client locally (MySQL Workbench or CLI)
2. Connect with:
   ```
   Host: sql12.freesqldatabase.com
   User: crm_admin
   Password: YourPassword123!
   Port: 3306
   ```
3. If this works locally, backend should work

### Backend Health Check
1. Test endpoint: `https://mini-crm-api.onrender.com/`
2. Should return: `{"message":"Mini CRM API is running with MySQL"}`
3. If returns error, database connection failing

### Check Render Logs
1. Render dashboard → mini-crm-api service
2. Click "Logs" tab
3. Look for:
   - ✅ `✅ MySQL Database connected successfully`
   - ✅ `✅ Database synchronized`
   - ❌ Any error messages below startup

---

## 🔍 Debug Mode

### Enable Database Query Logging
In `server/config/database.js`, change:
```javascript
logging: false,  // Change to console.log
```

To:
```javascript
logging: console.log,  // Logs all SQL queries
```

Redeploy and check Render logs for SQL queries.

### Check Actual Error Messages
1. In Render logs, look for detailed error
2. Copy error message
3. Search error on Google or check MySQL documentation
4. Most errors indicate specific permission/table/connection issues

---

## 📞 If Nothing Works

### Last Resort Steps:
1. [ ] Delete database on FreeSQLDatabase
2. [ ] Create new database with new name
3. [ ] Recreate tables with SQL script
4. [ ] Update ALL environment variables in Render
5. [ ] Restart Render service
6. [ ] Wait 2 minutes for connection

### Contact Support:
- **FreeSQLDatabase:** Support chat on their website
- **Render:** Support at render.com/support
- **Database:** Typical MySQL errors on MySQL.com documentation

---

## ✨ Common Errors & Meanings

```
ECONNREFUSED          → Can't connect, check host/port/credentials
ER_BAD_DB_ERROR       → Database doesn't exist
ER_NO_SUCH_TABLE      → Table doesn't exist
ER_BAD_FIELD_ERROR    → Column doesn't exist
ER_ACCESS_DENIED      → Wrong username/password
ER_PARSE_ERROR        → Malformed SQL query (backend issue)
ETIMEDOUT             → Connection timeout, network issue
```

---

**Still having issues? Check LIVE_DEPLOYMENT_GUIDE.md for comprehensive help.**
