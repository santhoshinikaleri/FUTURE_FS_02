# MySQL Setup Instructions

## Option 1: Using XAMPP (Recommended for Windows)

1. **Download XAMPP** (includes MySQL, PHP, Apache)
   - Download from: https://www.apachefriends.org/download.html
   - Install XAMPP to default location (C:\xampp)

2. **Start MySQL in XAMPP**
   - Open XAMPP Control Panel
   - Click "Start" button next to MySQL

3. **Create Database**
   - Click "Admin" button next to MySQL (opens phpMyAdmin)
   - Click "New" in the left sidebar
   - Database name: `mini_crm`
   - Collation: `utf8mb4_unicode_ci`
   - Click "Create"

4. **Update .env file** (already configured for local MySQL)
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=mini_crm
   DB_PORT=3306
   ```

5. **Run the application**
   ```bash
   npm run dev
   ```

## Option 2: Using MySQL Installer (Standalone)

1. **Download MySQL**
   - Download from: https://dev.mysql.com/downloads/installer/
   - Choose "MySQL Installer for Windows"

2. **Install MySQL**
   - Select "Developer Default" or "Server only"
   - Set root password (remember this!)
   - Complete installation

3. **Create Database**
   - Open MySQL Workbench or Command Line
   - Run: `CREATE DATABASE mini_crm;`

4. **Update .env file**
   - If you set a password, update `DB_PASSWORD` in `.env`

5. **Run the application**

## Option 3: Online MySQL (Free Cloud Database)

### Using FreeSQLDatabase.com
1. Go to: https://www.freesqldatabase.com/
2. Sign up for free MySQL database
3. Get your credentials
4. Update `.env` file with provided credentials

### Using PlanetScale.com (Recommended Cloud Option)
1. Go to: https://planetscale.com/
2. Sign up for free account
3. Create new database
4. Get connection details
5. Update `.env` file

## Verifying MySQL is Running

**Check MySQL Service:**
```powershell
Get-Service -Name "MySQL*"
```

**Start MySQL Service:**
```powershell
net start MySQL80
```

## Troubleshooting

### MySQL not starting
- Check if port 3306 is already in use
- Check MySQL error logs in XAMPP/logs folder

### Connection refused
- Make sure MySQL service is running
- Check firewall settings

### Access denied
- Verify username/password in .env
- Reset MySQL root password if needed

## Current Configuration

Your `.env` is configured for local MySQL with these defaults:
- Host: localhost
- User: root
- Password: (empty - default for XAMPP)
- Database: mini_crm
- Port: 3306

The application will automatically create tables when it starts!
