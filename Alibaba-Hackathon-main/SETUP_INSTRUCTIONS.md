# 📘 Complete Setup Instructions

## 🎯 What We've Built

Your Barangay eKYC system now has:

✅ **MySQL Database** with 8 tables for complete user management  
✅ **PHP REST API** for signup and login  
✅ **React Frontend** integrated with the API  
✅ **Dashboard** for logged-in users  
✅ **Automated setup scripts** for easy deployment  
✅ **PolarDB migration guide** for cloud deployment  

---

## 📂 New Files Created

### 1. Database Files
```
database/
└── setup.sql                    # Complete database schema with 8 tables
```

### 2. API Files
```
api/
├── config/
│   └── database.php            # Database connection configuration
├── signup.php                  # User registration endpoint
├── login.php                   # User authentication endpoint
└── test_connection.php         # Database connection test page
```

### 3. React Components
```
src/components/
└── Dashboard.jsx               # User dashboard after login
```

### 4. Documentation
```
DATABASE_SETUP_GUIDE.md         # Comprehensive setup guide (461 lines)
QUICK_START.md                  # Quick reference guide (262 lines)
SETUP_INSTRUCTIONS.md           # This file
```

### 5. Scripts
```
setup_database.bat              # Windows script for automated setup
```

---

## 🚀 Step-by-Step Setup

### Phase 1: Database Setup (5 minutes)

#### Option A: Automated Setup (Recommended)
```bash
# 1. Start XAMPP (Apache + MySQL)
# 2. Run the setup script:
setup_database.bat
```

#### Option B: Manual Setup
```bash
# 1. Start XAMPP (Apache + MySQL)
# 2. Open browser: http://localhost/phpmyadmin
# 3. Click "Import" tab
# 4. Choose file: database/setup.sql
# 5. Click "Go"
```

#### Verify Database
- Open: `http://localhost/phpmyadmin`
- Check for database: `barangay_ekyc`
- Should have 8 tables:
  - users
  - verification_codes
  - kyc_verification
  - id_documents
  - residency_documents
  - face_verification
  - user_sessions
  - audit_logs

---

### Phase 2: Test Database Connection (2 minutes)

```bash
# Open in browser:
http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/test_connection.php
```

You should see:
- ✅ Database connection successful
- ✅ All 8 tables present
- ✅ Sample users loaded
- ✅ PHP extensions available

---

### Phase 3: Test the Application (5 minutes)

#### 1. Start React App
```bash
cd C:\xampppp\htdocs\Hackathon\Alibaba\Alibaba-Hackathon
npm start
```

#### 2. Test Signup Flow
1. Navigate to: `http://localhost:3000/signup`
2. Fill the form:
   - First Name: John
   - Last Name: Doe
   - Email: john.doe@example.com
   - Phone: 09123456789
   - Password: Test@123
3. Complete verification steps
4. Click "Complete" on face verification
5. You should see "Signup successful!" alert

#### 3. Verify in Database
1. Go to phpMyAdmin: `http://localhost/phpmyadmin`
2. Click `barangay_ekyc` → `users`
3. Your new user should be there!

#### 4. Test Login
1. Navigate to: `http://localhost:3000/login`
2. Enter:
   - Email: john.doe@example.com
   - Password: Test@123
3. Click "Login"
4. You should see the Dashboard!

---

## 🗄️ Database Schema Overview

### users
**Purpose**: Store user account information
```sql
- user_id (Primary Key)
- first_name, middle_name, last_name
- email (Unique)
- phone
- password_hash
- has_middle_name
- status (pending/verified/rejected/suspended)
- created_at, updated_at
```

### kyc_verification
**Purpose**: Track KYC verification process
```sql
- kyc_id (Primary Key)
- user_id (Foreign Key → users)
- verification_method (id-scan/bill-scan)
- verification_status (pending/in_progress/completed/failed)
- created_at, updated_at, completed_at
```

### id_documents
**Purpose**: Store scanned ID information
```sql
- doc_id (Primary Key)
- kyc_id, user_id (Foreign Keys)
- id_type (passport/driver-license/national-id/residence-permit)
- id_number
- issue_date, expiry_date
- front_image_path, back_image_path
- created_at
```

### residency_documents
**Purpose**: Store proof of residency
```sql
- doc_id (Primary Key)
- kyc_id, user_id (Foreign Keys)
- document_type (utility-bill/bank-statement/lease-agreement/mortgage-statement/other)
- provider_issuer
- billing_period
- account_number_last4
- document_path, additional_document_path
- created_at
```

### face_verification
**Purpose**: Store face verification data
```sql
- face_id (Primary Key)
- kyc_id, user_id (Foreign Keys)
- face_image_path
- verification_score
- is_verified
- verification_details (JSON)
- created_at
```

### user_sessions
**Purpose**: Track login sessions
```sql
- session_id (Primary Key)
- user_id (Foreign Key → users)
- session_token
- ip_address
- user_agent
- expires_at
- created_at
```

### verification_codes
**Purpose**: Store email/phone verification codes
```sql
- code_id (Primary Key)
- user_id (Foreign Key → users)
- code
- code_type (email/phone)
- is_verified
- expires_at
- created_at
```

### audit_logs
**Purpose**: Track all system activities
```sql
- log_id (Primary Key)
- user_id (Foreign Key → users)
- action
- table_name
- record_id
- old_values (JSON)
- new_values (JSON)
- ip_address
- created_at
```

---

## 🔌 API Endpoints

### 1. Signup API
**Endpoint**: `POST /api/signup.php`

**Request Body**:
```json
{
  "firstName": "John",
  "middleName": "Santos",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "09123456789",
  "password": "Test@123",
  "verificationType": "id-scan",
  "idData": {
    "idType": "national-id",
    "idNumber": "1234567890",
    "issueDate": "2020-01-01",
    "expiryDate": "2030-01-01",
    "frontImage": "/uploads/id_front.jpg",
    "backImage": "/uploads/id_back.jpg"
  },
  "billData": null,
  "faceData": {
    "faceImagePath": "/uploads/face.jpg",
    "isVerified": true
  }
}
```

**Success Response** (201):
```json
{
  "success": true,
  "message": "User was created successfully.",
  "userId": 3,
  "kycId": 3
}
```

**Error Response** (400):
```json
{
  "success": false,
  "message": "Unable to create user. Data is incomplete."
}
```

### 2. Login API
**Endpoint**: `POST /api/login.php`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "Test@123"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Login successful.",
  "sessionToken": "a1b2c3d4e5f6g7h8i9j0...",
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

**Error Response** (401):
```json
{
  "success": false,
  "message": "Invalid email or password."
}
```

---

## ☁️ PolarDB Cloud Setup

### Why PolarDB?

- **Alibaba Cloud's flagship database**
- Compatible with MySQL
- High performance and scalability
- Automatic backups and disaster recovery
- Read-write splitting for better performance

### Quick Migration Steps

1. **Create PolarDB Instance** on Alibaba Cloud Console
2. **Configure Instance**:
   - Edition: Standard (dev) or Enterprise (prod)
   - Node Spec: 2 cores, 4GB RAM minimum
   - Storage: Auto-scaling
   - Database Engine: MySQL 8.0

3. **Get Connection String**:
   ```
   xxx.mysql.polardb.rds.aliyuncs.com:3306
   ```

4. **Update** `api/config/database.php`:
   ```php
   private $host = "xxx.mysql.polardb.rds.aliyuncs.com";
   private $username = "your_admin_user";
   private $password = "your_secure_password";
   ```

5. **Import Schema**:
   ```bash
   mysql -h xxx.mysql.polardb.rds.aliyuncs.com -P 3306 -u admin -p
   source database/setup.sql
   ```

6. **Test Connection**:
   - Update test_connection.php with PolarDB credentials
   - Visit: your-domain.com/api/test_connection.php

### Full PolarDB Guide
See [DATABASE_SETUP_GUIDE.md](DATABASE_SETUP_GUIDE.md#polardb-setup) for detailed instructions.

---

## 🔐 Security Considerations

### Current Implementation
✅ Password hashing with bcrypt  
✅ Prepared statements (SQL injection prevention)  
✅ CORS headers configured  
✅ Session token generation  
✅ Audit logging  

### Recommended Enhancements
🔒 **Add JWT tokens** for better authentication  
🔒 **Implement rate limiting** to prevent brute force  
🔒 **Add input validation** on all API endpoints  
🔒 **Enable SSL/HTTPS** for production  
🔒 **Implement CSRF protection**  
🔒 **Add email verification** for new signups  
🔒 **Implement 2FA** for enhanced security  

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Database tables created successfully
- [ ] Can connect to database from PHP
- [ ] Signup creates new user in database
- [ ] Password is hashed (not plain text)
- [ ] Login with correct credentials works
- [ ] Login with wrong credentials fails
- [ ] Dashboard loads after login
- [ ] User data persists in localStorage
- [ ] Logout clears session

### Sample Test Data

**Valid Signup**:
```
Name: John Santos Doe
Email: john.doe@test.com
Phone: 09123456789
Password: Test@123
```

**Invalid Signup** (should fail):
```
Password: test123  (no uppercase, no symbol)
Phone: 123456    (wrong format)
Email: invalid   (not an email)
```

---

## 🐛 Troubleshooting

### "Connection error: SQLSTATE[HY000] [2002]"
**Cause**: MySQL not running  
**Fix**: Start MySQL in XAMPP Control Panel

### "Database barangay_ekyc not found"
**Cause**: Database not created  
**Fix**: Run `setup_database.bat` or import `setup.sql`

### "API returns 404"
**Cause**: Apache not running or wrong path  
**Fix**: 
1. Start Apache in XAMPP
2. Verify path: `http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/`

### "CORS error in browser console"
**Cause**: Missing CORS headers  
**Fix**: Headers already added in PHP files. Clear browser cache.

### "Password verification failed"
**Cause**: Password doesn't meet requirements  
**Fix**: Use strong password (e.g., Test@123)

### "Blank page on signup/login"
**Cause**: JavaScript error or API error  
**Fix**: 
1. Open browser console (F12)
2. Check for errors
3. Verify API endpoint URLs in code

---

## 📊 What Happens During Signup?

```
User fills form
     ↓
Frontend validates data
     ↓
POST /api/signup.php
     ↓
Backend validates again
     ↓
Check if email exists
     ↓
Hash password with bcrypt
     ↓
Start database transaction
     ↓
INSERT into users table
     ↓
INSERT into kyc_verification table
     ↓
INSERT into id_documents/residency_documents table
     ↓
INSERT into face_verification table
     ↓
INSERT into audit_logs table
     ↓
Commit transaction
     ↓
Return success response
     ↓
Frontend redirects to login
```

---

## 📈 Next Development Steps

### Phase 1: File Upload
- [ ] Implement actual file upload for ID/documents
- [ ] Store files in `/uploads` directory
- [ ] Save file paths in database
- [ ] Add file validation (type, size)

### Phase 2: Email Verification
- [ ] Integrate email service (SendGrid/Mailgun)
- [ ] Send verification code on signup
- [ ] Validate code from database
- [ ] Update `is_verified` status

### Phase 3: Face Recognition
- [ ] Integrate Face++ or AWS Rekognition
- [ ] Capture face image from webcam
- [ ] Compare with ID photo
- [ ] Store verification score

### Phase 4: Admin Panel
- [ ] Create admin login
- [ ] View pending verifications
- [ ] Approve/reject users
- [ ] View audit logs

### Phase 5: Production Deployment
- [ ] Migrate to PolarDB
- [ ] Deploy to Alibaba Cloud ECS
- [ ] Configure SSL certificate
- [ ] Set up CDN for static files
- [ ] Configure automated backups

---

## 📚 Additional Resources

- **MySQL Documentation**: https://dev.mysql.com/doc/
- **PHP PDO Tutorial**: https://www.php.net/manual/en/book.pdo.php
- **PolarDB Documentation**: https://www.alibabacloud.com/help/doc-detail/58764.htm
- **React Documentation**: https://react.dev/

---

## ✅ Setup Complete!

Your Barangay eKYC system is now fully functional with:

✨ Complete database structure  
✨ Working signup and login APIs  
✨ React frontend integration  
✨ User dashboard  
✨ Session management  
✨ Audit logging  

**You're ready to start building more features!** 🎉

---

**Last Updated**: November 20, 2025  
**Version**: 1.0.0  
**Author**: Qoder AI
