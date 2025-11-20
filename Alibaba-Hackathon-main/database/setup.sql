-- ============================================
-- Barangay eKYC System Database Setup
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS barangay_ekyc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE barangay_ekyc;

-- ============================================
-- Table: users
-- Store basic user information
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100) NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    has_middle_name BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    status ENUM(
        'pending',
        'verified',
        'rejected',
        'suspended'
    ) DEFAULT 'pending',
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: verification_codes
-- Store email/phone verification codes
-- ============================================
CREATE TABLE IF NOT EXISTS verification_codes (
    code_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    code VARCHAR(10) NOT NULL,
    code_type ENUM('email', 'phone') NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    INDEX idx_user_code (user_id, code),
    INDEX idx_expires (expires_at)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: kyc_verification
-- Store KYC verification details
-- ============================================
CREATE TABLE IF NOT EXISTS kyc_verification (
    kyc_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    verification_method ENUM('id-scan', 'bill-scan') NOT NULL,
    verification_status ENUM(
        'pending',
        'in_progress',
        'completed',
        'failed'
    ) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    INDEX idx_user_verification (user_id),
    INDEX idx_status (verification_status)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: id_documents
-- Store scanned ID information
-- ============================================
CREATE TABLE IF NOT EXISTS id_documents (
    doc_id INT AUTO_INCREMENT PRIMARY KEY,
    kyc_id INT NOT NULL,
    user_id INT NOT NULL,
    id_type ENUM(
        'passport',
        'driver-license',
        'national-id',
        'residence-permit'
    ) NOT NULL,
    id_number VARCHAR(100) NOT NULL,
    issue_date DATE NULL,
    expiry_date DATE NULL,
    front_image_path VARCHAR(500) NULL,
    back_image_path VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (kyc_id) REFERENCES kyc_verification (kyc_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    INDEX idx_user_doc (user_id),
    INDEX idx_kyc_doc (kyc_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: residency_documents
-- Store proof of residency documents
-- ============================================
CREATE TABLE IF NOT EXISTS residency_documents (
    doc_id INT AUTO_INCREMENT PRIMARY KEY,
    kyc_id INT NOT NULL,
    user_id INT NOT NULL,
    document_type ENUM(
        'utility-bill',
        'bank-statement',
        'lease-agreement',
        'mortgage-statement',
        'other'
    ) NOT NULL,
    provider_issuer VARCHAR(255) NULL,
    billing_period VARCHAR(100) NULL,
    account_number_last4 VARCHAR(4) NULL,
    document_path VARCHAR(500) NULL,
    additional_document_path VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (kyc_id) REFERENCES kyc_verification (kyc_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    INDEX idx_user_doc (user_id),
    INDEX idx_kyc_doc (kyc_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: face_verification
-- Store face verification data
-- ============================================
CREATE TABLE IF NOT EXISTS face_verification (
    face_id INT AUTO_INCREMENT PRIMARY KEY,
    kyc_id INT NOT NULL,
    user_id INT NOT NULL,
    face_image_path VARCHAR(500) NULL,
    verification_score DECIMAL(5, 2) NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_details TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (kyc_id) REFERENCES kyc_verification (kyc_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    INDEX idx_user_face (user_id),
    INDEX idx_kyc_face (kyc_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: user_sessions
-- Track user login sessions
-- ============================================
CREATE TABLE IF NOT EXISTS user_sessions (
    session_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    session_token VARCHAR(500) NOT NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE CASCADE,
    INDEX idx_token (session_token (255)),
    INDEX idx_user_session (user_id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Table: audit_logs
-- Track all important system activities
-- ============================================
CREATE TABLE IF NOT EXISTS audit_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    action VARCHAR(100) NOT NULL,
    table_name VARCHAR(100) NULL,
    record_id INT NULL,
    old_values TEXT NULL,
    new_values TEXT NULL,
    ip_address VARCHAR(45) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE SET NULL,
    INDEX idx_user_logs (user_id),
    INDEX idx_action (action),
    INDEX idx_created (created_at)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ============================================
-- Insert Sample Data for Testing
-- ============================================

-- Sample user (password: Test@123)
-- Password hash generated using bcrypt
INSERT INTO
    users (
        first_name,
        middle_name,
        last_name,
        email,
        phone,
        password_hash,
        has_middle_name,
        status
    )
VALUES (
        'Juan',
        'Santos',
        'Dela Cruz',
        'juan.delacruz@email.com',
        '09123456789',
        '$2b$10$rKZqGVJQMhQjGBqK4z3SNeYPGZcLPzLqVJ0aX9xJyKZqGVJQMhQjG',
        TRUE,
        'verified'
    ),
    (
        'Maria',
        NULL,
        'Garcia',
        'maria.garcia@email.com',
        '09987654321',
        '$2b$10$rKZqGVJQMhQjGBqK4z3SNeYPGZcLPzLqVJ0aX9xJyKZqGVJQMhQjG',
        FALSE,
        'pending'
    );

-- Show created tables
SHOW TABLES;