# Database Setup Script for FreeSQLDatabase (MySQL)

Run this SQL script in FreeSQLDatabase phpMyAdmin to create all required tables.

## Step-by-Step:
1. Login to FreeSQLDatabase account
2. Click on your database
3. Click "phpMyAdmin"
4. Click on your database name in left sidebar
5. Go to "SQL" tab
6. Copy and paste the entire script below
7. Click "Go"
8. Done! Tables are created

---

## SQL Script:

```sql
-- Create Admins/Users table
CREATE TABLE IF NOT EXISTS Admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Leads table
CREATE TABLE IF NOT EXISTS Leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  company VARCHAR(255),
  status VARCHAR(50) DEFAULT 'New',
  notes LONGTEXT,
  adminId INT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (adminId) REFERENCES Admins(id) ON DELETE CASCADE,
  INDEX idx_adminId (adminId),
  INDEX idx_email (email),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Verify tables created
SHOW TABLES;
DESCRIBE Admins;
DESCRIBE Leads;
```

---

## What These Tables Do:

### Admins Table
- Stores user/admin login credentials
- Fields: id, username, email, password, timestamps
- Used for authentication

### Leads Table
- Stores all CRM leads
- Fields: id, name, email, phone, company, status, notes, adminId, timestamps
- adminId links leads to specific admin user
- status can be: New, Contacted, Converted, etc.

---

## After Creating Tables:

1. ✅ Tables are created
2. ✅ All indexes are set up
3. ✅ Foreign keys are configured
4. ✅ Ready for backend to connect!

Next: Deploy backend to Render (see LIVE_DEPLOYMENT_GUIDE.md)
