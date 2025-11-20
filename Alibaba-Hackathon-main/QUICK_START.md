# 🚀 Quick Start Guide - Database Setup

Follow these steps to get your Barangay eKYC system up and running with database integration.

---

## ⚡ Fast Setup (5 Minutes)

### Step 1: Start XAMPP
1. Open **XAMPP Control Panel**
2. Click **Start** on **Apache** ✅
3. Click **Start** on **MySQL** ✅

### Step 2: Run Database Setup Script
```bash
# Double-click this file in Windows Explorer:
setup_database.bat

# OR run from command prompt:
cd C:\xampppp\htdocs\Hackathon\Alibaba\Alibaba-Hackathon
setup_database.bat
```

### Step 3: Verify Database
1. Open browser: `http://localhost/phpmyadmin`
2. Look for `barangay_ekyc` database on the left
3. You should see 8 tables

### Step 4: Start React App
```bash
npm start
```

### Step 5: Test the System
1. **Signup**: `http://localhost:3000/signup`
   - Fill the form with your details
   - Complete all verification steps
   - Click "Complete" on face verification

2. **Login**: `http://localhost:3000/login`
   - Use the email and password you just created
   - You'll be redirected to the Dashboard

3. **Check Database**:
   - Go to phpMyAdmin
   - Click `barangay_ekyc` → `users` table
   - Your new user should be there! ✨

---

## 📁 File Structure

```
Alibaba-Hackathon/
├── api/                          # Backend API
│   ├── config/
│   │   └── database.php         # Database connection
│   ├── signup.php               # Registration endpoint
│   └── login.php                # Authentication endpoint
│
├── database/
│   └── setup.sql                # Database schema & tables
│
├── src/
│   └── components/
│       ├── SignupForm.jsx       # ✅ Updated with API integration
│       ├── LoginForm.jsx        # ✅ Updated with API integration
│       └── Dashboard.jsx        # ✅ New dashboard component
│
├── setup_database.bat           # Automated setup script
├── DATABASE_SETUP_GUIDE.md      # Detailed documentation
└── QUICK_START.md               # This file
```

---

## 🔧 What Happens During Signup?

1. **User fills form** → Form data validated
2. **API called** → `POST /api/signup.php`
3. **Data saved to database**:
   - `users` table → Basic info (name, email, phone, password)
   - `kyc_verification` table → Verification method (ID/Bill scan)
   - `id_documents` or `residency_documents` → Scanned documents
   - `face_verification` table → Face verification data
   - `audit_logs` table → Activity tracking
4. **Success** → Redirect to login

---

## 🔑 Test Credentials

Pre-created test users in the database:

**User 1** (Verified):
- Email: `juan.delacruz@email.com`
- Password: `Test@123`
- Status: Verified ✅

**User 2** (Pending):
- Email: `maria.garcia@email.com`
- Password: `Test@123`
- Status: Pending ⏳

---

## 🌐 API Endpoints

### 1. Signup
```
POST http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/signup.php

Body (JSON):
{
  "firstName": "John",
  "middleName": "Santos",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "09123456789",
  "password": "Test@123",
  "verificationType": "id-scan",
  "idData": { ... },
  "billData": { ... },
  "faceData": { ... }
}

Response:
{
  "success": true,
  "message": "User was created successfully.",
  "userId": 3,
  "kycId": 3
}
```

### 2. Login
```
POST http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/login.php

Body (JSON):
{
  "email": "john@example.com",
  "password": "Test@123"
}

Response:
{
  "success": true,
  "message": "Login successful.",
  "sessionToken": "a1b2c3d4e5f6...",
  "user": {
    "userId": 3,
    "firstName": "John",
    "middleName": "Santos",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "09123456789",
    "status": "pending"
  }
}
```

---

## 🗄️ Database Tables

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `users` | User accounts | email, password_hash, status |
| `kyc_verification` | KYC tracking | verification_method, status |
| `id_documents` | ID scans | id_type, id_number, images |
| `residency_documents` | Bills/documents | document_type, images |
| `face_verification` | Face data | face_image_path, score |
| `user_sessions` | Login sessions | session_token, expires_at |
| `verification_codes` | Email/SMS codes | code, is_verified |
| `audit_logs` | Activity logs | action, user_id, timestamp |

---

## ☁️ PolarDB Cloud Setup (Optional)

For production deployment with Alibaba Cloud PolarDB:

1. **Create PolarDB Instance** on Alibaba Cloud
2. **Get Connection Details**:
   - Host: `xxx.mysql.polardb.rds.aliyuncs.com`
   - Port: `3306`
   - Username: Your admin username
   - Password: Your secure password

3. **Update** `api/config/database.php`:
   ```php
   private $host = "xxx.mysql.polardb.rds.aliyuncs.com";
   private $username = "your_username";
   private $password = "your_password";
   ```

4. **Import Schema** to PolarDB:
   - Connect to PolarDB
   - Run `database/setup.sql`

📖 **Full PolarDB Guide**: See [DATABASE_SETUP_GUIDE.md](DATABASE_SETUP_GUIDE.md#polardb-setup)

---

## 🐛 Troubleshooting

### Problem: "Connection error: SQLSTATE[HY000] [2002]"
**Solution**: 
- ✅ Start MySQL in XAMPP Control Panel
- ✅ Check if port 3306 is free

### Problem: "Database barangay_ekyc not found"
**Solution**: 
- ✅ Run `setup_database.bat` again
- ✅ Or manually import `database/setup.sql` in phpMyAdmin

### Problem: "API returns 404"
**Solution**: 
- ✅ Make sure Apache is running
- ✅ Check file path: `C:\xampppp\htdocs\Hackathon\Alibaba\Alibaba-Hackathon\api\`

### Problem: "CORS error"
**Solution**: 
- ✅ Headers are already set in PHP files
- ✅ Make sure you're accessing via `http://localhost:3000`

### Problem: "Login fails with correct password"
**Solution**: 
- ✅ Password must meet requirements: 8+ chars, uppercase, number, symbol
- ✅ Example: `Test@123`

---

## 📝 Next Steps

After successful setup:

1. ✅ **Add File Upload**: Implement actual image upload for IDs/documents
2. ✅ **Email Service**: Integrate SendGrid/Mailgun for verification emails
3. ✅ **Face Recognition**: Use Face++ or AWS Rekognition API
4. ✅ **Admin Panel**: Create admin interface for approving users
5. ✅ **Security**: Add JWT tokens, rate limiting, input sanitization
6. ✅ **Testing**: Write unit tests for API endpoints
7. ✅ **Deploy**: Host on Alibaba Cloud with PolarDB

---

## 📞 Need Help?

- **Detailed Guide**: [DATABASE_SETUP_GUIDE.md](DATABASE_SETUP_GUIDE.md)
- **Check Logs**: 
  - Apache: `C:\xampp\apache\logs\error.log`
  - PHP: `C:\xampp\php\logs\php_error_log`
  - MySQL: `C:\xampp\mysql\data\mysql_error.log`

---

**Ready to Code!** 🎉

Your database is set up, APIs are ready, and the frontend is connected. Start building amazing features!
