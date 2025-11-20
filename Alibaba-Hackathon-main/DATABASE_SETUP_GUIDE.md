# Database Setup Guide - Barangay eKYC System

This guide will walk you through setting up the MySQL database using XAMPP and configuring PolarDB (Alibaba Cloud).

---

## 📋 Table of Contents

1. [XAMPP MySQL Setup](#xampp-mysql-setup)
2. [Database Creation](#database-creation)
3. [API Configuration](#api-configuration)
4. [Testing the Setup](#testing-the-setup)
5. [PolarDB Setup (Alibaba Cloud)](#polardb-setup)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 XAMPP MySQL Setup

### Step 1: Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Click **Start** next to **Apache**
3. Click **Start** next to **MySQL**
4. Both should show **green** status when running

![XAMPP Control Panel](https://i.imgur.com/example.png)

### Step 2: Access phpMyAdmin

1. Open your browser
2. Navigate to: `http://localhost/phpmyadmin`
3. You should see the phpMyAdmin interface

---

## 🗄️ Database Creation

### Method 1: Using phpMyAdmin (GUI)

1. **Open phpMyAdmin**: `http://localhost/phpmyadmin`

2. **Import SQL File**:
   - Click on **Import** tab
   - Click **Choose File**
   - Select: `database/setup.sql` from your project
   - Click **Go** button at the bottom
   - Wait for success message

3. **Verify Database**:
   - Look for `barangay_ekyc` in the left sidebar
   - Click on it to expand
   - You should see all tables created

### Method 2: Using SQL Command Line

1. **Open MySQL Command Line**:
   ```bash
   # Windows
   cd C:\xampp\mysql\bin
   mysql -u root -p
   ```

2. **Execute Setup File**:
   ```sql
   source C:/xampppp/htdocs/Hackathon/Alibaba/Alibaba-Hackathon/database/setup.sql
   ```

3. **Verify Creation**:
   ```sql
   USE barangay_ekyc;
   SHOW TABLES;
   ```

### Expected Tables

After setup, you should have these tables:

- ✅ `users` - User account information
- ✅ `verification_codes` - Email/SMS verification codes
- ✅ `kyc_verification` - KYC process tracking
- ✅ `id_documents` - Scanned ID information
- ✅ `residency_documents` - Proof of residency documents
- ✅ `face_verification` - Face verification data
- ✅ `user_sessions` - Login sessions
- ✅ `audit_logs` - System activity logs

---

## ⚙️ API Configuration

### Step 1: Verify PHP API Files

Your API files should be located at:
```
api/
├── config/
│   └── database.php       # Database configuration
├── signup.php             # User registration endpoint
└── login.php              # User login endpoint
```

### Step 2: Configure Database Connection

Open `api/config/database.php` and verify settings:

```php
private $host = "localhost";
private $db_name = "barangay_ekyc";
private $username = "root";      // Default XAMPP username
private $password = "";          // Default XAMPP password (empty)
```

### Step 3: Test API Endpoints

**Test Signup API**:
```bash
# Using curl (PowerShell)
curl -X POST http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/signup.php `
  -H "Content-Type: application/json" `
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "phone": "09123456789",
    "password": "Test@123",
    "verificationType": "id-scan"
  }'
```

**Test Login API**:
```bash
curl -X POST http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/login.php `
  -H "Content-Type: application/json" `
  -d '{
    "email": "test@example.com",
    "password": "Test@123"
  }'
```

---

## 🧪 Testing the Setup

### Step 1: Start the React Application

```bash
cd C:\xampppp\htdocs\Hackathon\Alibaba\Alibaba-Hackathon
npm start
```

### Step 2: Test Signup Flow

1. Navigate to: `http://localhost:3000/signup`
2. Fill in the registration form:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Phone: 09123456789
   - Password: Test@123 (meets all requirements)
3. Complete all verification steps
4. Submit the form

### Step 3: Verify Database Entry

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Select `barangay_ekyc` database
3. Click on `users` table
4. You should see the new user entry

### Step 4: Test Login

1. Navigate to: `http://localhost:3000/login`
2. Enter the credentials you just created
3. You should be redirected to the Dashboard

---

## ☁️ PolarDB Setup (Alibaba Cloud)

PolarDB is Alibaba Cloud's cloud-native relational database service. Here's how to set it up:

### Step 1: Create Alibaba Cloud Account

1. Go to: https://www.alibabacloud.com/
2. Click **Sign Up** / **Free Trial**
3. Complete registration
4. Verify your email and phone

### Step 2: Access PolarDB Console

1. Log in to Alibaba Cloud Console
2. Search for **PolarDB** in the products search
3. Click **PolarDB for MySQL**
4. Click **Create Instance**

### Step 3: Configure PolarDB Instance

**Basic Configuration**:
- **Region**: Select closest to your location
- **Zone**: Default or select specific zone
- **Network Type**: VPC (Recommended)
- **VPC**: Create new or select existing

**Instance Specifications**:
- **Edition**: Standard Edition (for testing) or Enterprise Edition (production)
- **Node Specification**: 
  - Entry-level: 2 cores, 4GB RAM
  - Production: 4+ cores, 8GB+ RAM
- **Storage**: Auto-scaling (recommended) or fixed capacity
- **Cluster Nodes**: 1 Primary + 1 Read-only (minimum)

**Database Settings**:
- **Database Engine**: MySQL 8.0 (recommended)
- **Database Name**: `barangay_ekyc`
- **Character Set**: utf8mb4

**Account Configuration**:
- **Username**: `admin` (or your preferred username)
- **Password**: Strong password (8+ characters, mixed case, numbers, symbols)

**Network Security**:
- **Whitelist IP**: Add your application server IP
  - For testing: `0.0.0.0/0` (NOT recommended for production)
  - For production: Specific IP addresses only

### Step 4: Create Database and Import Schema

1. **Access Database**:
   - Get connection string from PolarDB console
   - Format: `xxx.mysql.polardb.rds.aliyuncs.com:3306`

2. **Connect Using MySQL Client**:
   ```bash
   mysql -h xxx.mysql.polardb.rds.aliyuncs.com -P 3306 -u admin -p
   ```

3. **Create Database**:
   ```sql
   CREATE DATABASE IF NOT EXISTS barangay_ekyc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   USE barangay_ekyc;
   ```

4. **Import Schema**:
   - Copy contents of `database/setup.sql`
   - Execute in PolarDB console or MySQL client

### Step 5: Configure Application to Use PolarDB

Update `api/config/database.php`:

```php
<?php
class Database {
    // PolarDB Configuration
    private $host = "xxx.mysql.polardb.rds.aliyuncs.com";
    private $db_name = "barangay_ekyc";
    private $username = "admin";           // Your PolarDB username
    private $password = "YourPassword";    // Your PolarDB password
    private $port = "3306";
    private $charset = "utf8mb4";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $dsn = "mysql:host=" . $this->host . 
                   ";port=" . $this->port . 
                   ";dbname=" . $this->db_name . 
                   ";charset=" . $this->charset;
            
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::MYSQL_ATTR_SSL_CA => true,  // Enable SSL for security
            ];
            
            $this->conn = new PDO($dsn, $this->username, $this->password, $options);
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }
        return $this->conn;
    }
}
?>
```

### Step 6: Test PolarDB Connection

```bash
# Test connection using PHP
php -r "
  \$conn = new PDO('mysql:host=xxx.polardb.rds.aliyuncs.com;dbname=barangay_ekyc', 'admin', 'password');
  echo 'Connected successfully!';
"
```

### PolarDB Features to Leverage

1. **Read-Write Splitting**: 
   - Use primary node for writes
   - Use read-only nodes for queries
   
2. **Automatic Backups**:
   - Configure in console: Backup Policy
   - Set retention period (7-30 days)

3. **Monitoring**:
   - Access CloudMonitor for performance metrics
   - Set up alerts for critical metrics

4. **Scaling**:
   - Add read-only nodes as traffic grows
   - Vertical scaling for more resources

---

## 🔍 Troubleshooting

### Common Issues

#### 1. **Cannot Connect to Database**

**Error**: `Connection error: SQLSTATE[HY000] [2002]`

**Solutions**:
- ✅ Check if MySQL is running in XAMPP
- ✅ Verify database credentials in `api/config/database.php`
- ✅ Ensure database `barangay_ekyc` exists

#### 2. **CORS Errors in Browser**

**Error**: `Access to fetch blocked by CORS policy`

**Solution**: Headers are already set in API files. If still occurring:
- Add `.htaccess` file in `api/` folder:
  ```apache
  Header set Access-Control-Allow-Origin "*"
  Header set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
  Header set Access-Control-Allow-Headers "Content-Type, Authorization"
  ```

#### 3. **API Returns 404**

**Error**: `404 Not Found`

**Solutions**:
- ✅ Verify Apache is running in XAMPP
- ✅ Check file path: `http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/signup.php`
- ✅ Ensure PHP files are in correct location

#### 4. **Database Tables Not Created**

**Solutions**:
- ✅ Re-run `database/setup.sql` in phpMyAdmin
- ✅ Check for SQL errors in phpMyAdmin output
- ✅ Ensure user has CREATE privileges

#### 5. **Password Hash Not Working**

**Error**: Login fails even with correct password

**Solutions**:
- ✅ Ensure PHP version 5.5+ (supports `password_hash()`)
- ✅ Verify password meets requirements (8+ chars, uppercase, number, symbol)
- ✅ Check `password_hash` column is VARCHAR(255)

---

## 📊 Database Structure Overview

```
barangay_ekyc
│
├── users (Core user information)
│   ├── user_id (PK)
│   ├── first_name, middle_name, last_name
│   ├── email, phone
│   ├── password_hash
│   └── status (pending, verified, rejected, suspended)
│
├── kyc_verification (KYC process tracking)
│   ├── kyc_id (PK)
│   ├── user_id (FK → users)
│   ├── verification_method (id-scan, bill-scan)
│   └── verification_status
│
├── id_documents (Government ID information)
│   ├── doc_id (PK)
│   ├── kyc_id (FK → kyc_verification)
│   ├── id_type, id_number
│   └── front_image_path, back_image_path
│
├── residency_documents (Proof of residency)
│   ├── doc_id (PK)
│   ├── kyc_id (FK → kyc_verification)
│   ├── document_type
│   └── document_path
│
├── face_verification (Facial recognition data)
│   ├── face_id (PK)
│   ├── kyc_id (FK → kyc_verification)
│   └── face_image_path, verification_score
│
├── user_sessions (Login sessions)
│   ├── session_id (PK)
│   ├── user_id (FK → users)
│   └── session_token, expires_at
│
└── audit_logs (System activity tracking)
    ├── log_id (PK)
    ├── user_id (FK → users)
    └── action, timestamp
```

---

## 🎯 Next Steps

After completing the database setup:

1. ✅ **Implement File Upload**: Add functionality to store ID/document images
2. ✅ **Email Verification**: Integrate email service for verification codes
3. ✅ **Face Recognition**: Implement facial recognition API
4. ✅ **Admin Panel**: Create admin interface for user verification
5. ✅ **Security Enhancements**: Add JWT tokens, rate limiting
6. ✅ **Backup Strategy**: Set up automated database backups

---

## 📞 Support

If you encounter issues:

1. Check the Troubleshooting section above
2. Review XAMPP error logs: `C:\xampp\apache\logs\error.log`
3. Check PHP errors: `C:\xampp\php\logs\php_error_log`
4. Review MySQL logs: `C:\xampp\mysql\data\mysql_error.log`

---

## 📝 Notes

- **Default Test User**:
  - Email: `juan.delacruz@email.com`
  - Password: `Test@123`
  - Status: Verified

- **Security Reminders**:
  - ❌ Never commit database credentials to Git
  - ✅ Use environment variables for production
  - ✅ Enable SSL for PolarDB connections
  - ✅ Implement rate limiting on APIs
  - ✅ Regular security audits and updates

---

**Last Updated**: November 20, 2025
**Version**: 1.0.0
