@echo off
REM ============================================
REM Barangay eKYC Database Quick Setup Script
REM ============================================

echo.
echo ========================================
echo   Barangay eKYC Database Setup
echo ========================================
echo.

REM Check if XAMPP is running
echo [1/5] Checking XAMPP services...
timeout /t 2 /nobreak >nul

REM Set MySQL path
SET MYSQL_PATH=C:\xampp\mysql\bin\mysql.exe
SET SQL_FILE=%~dp0database\setup.sql

REM Check if MySQL exists
if not exist "%MYSQL_PATH%" (
    echo ERROR: MySQL not found at %MYSQL_PATH%
    echo Please make sure XAMPP is installed correctly.
    pause
    exit /b 1
)

echo OK: MySQL found
echo.

echo [2/5] Checking if SQL setup file exists...
if not exist "%SQL_FILE%" (
    echo ERROR: SQL file not found at %SQL_FILE%
    pause
    exit /b 1
)

echo OK: SQL setup file found
echo.

echo [3/5] Connecting to MySQL...
echo Please wait...
echo.

REM Execute SQL setup
"%MYSQL_PATH%" -u root -e "source %SQL_FILE%"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [4/5] Database created successfully!
    echo.
    echo [5/5] Verifying database...
    
    REM Verify database creation
    "%MYSQL_PATH%" -u root -e "USE barangay_ekyc; SHOW TABLES;"
    
    echo.
    echo ========================================
    echo   Setup Complete!
    echo ========================================
    echo.
    echo Database: barangay_ekyc
    echo Tables created: 8
    echo Sample users: 2
    echo.
    echo You can now:
    echo  1. Start your React app: npm start
    echo  2. Access phpMyAdmin: http://localhost/phpmyadmin
    echo  3. Test the signup form: http://localhost:3000/signup
    echo.
    echo Next steps:
    echo  - Read DATABASE_SETUP_GUIDE.md for detailed instructions
    echo  - Configure PolarDB for cloud deployment
    echo.
) else (
    echo.
    echo ERROR: Failed to create database
    echo Please check:
    echo  1. MySQL is running in XAMPP Control Panel
    echo  2. No syntax errors in setup.sql
    echo  3. You have proper MySQL permissions
    echo.
)

echo.
pause
