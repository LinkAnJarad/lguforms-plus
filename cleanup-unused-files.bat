@echo off
setlocal EnableDelayedExpansion

echo.
echo ==== SmartBarangay Auto-Fill - Cleanup Unused Files ====
echo.

set "rootPath=%~dp0"

set removedCount=0
set notFoundCount=0

echo Checking files to remove...
echo.

REM --- Loop through and remove specified files ---
FOR %%F IN (
    "backend\app\api\v1\auth.py"
    "backend\app\api\v1\uploads.py"
    "backend\app\api\v1\ai.py"
    "backend\app\api\v1\health.py"
    "backend\app\models\user.py"
    "backend\app\models\submission.py"
    "backend\app\services\auth_service.py"
    "backend\app\services\storage_service.py"
    "backend\app\dependencies\auth.py"
    "backend\app\dependencies\database.py"
    "backend\app\core\db.py"
    "backend\app\core\security.py"
    "backend\app\schemas\auth.py"
    "backend\app\schemas\submission.py"
    "backend\app\schemas\user.py"
    "frontend\src\pages\Login.tsx"
    "frontend\src\pages\Register.tsx"
    "frontend\src\pages\Dashboard.tsx"
    "frontend\src\pages\SubmitForm.tsx"
    "frontend\src\pages\AdminReview.tsx"
    "frontend\src\pages\TestExtraction.tsx"
    "frontend\src\pages\TestPdfAutoFill.tsx"
    "frontend\src\components\Layout.tsx"
    "frontend\src\components\LoginForm.tsx"
    "frontend\src\components\SignupForm.tsx"
    "frontend\src\components\Step1BasicInfo.tsx"
    "frontend\src\components\Step2VerificationCode.tsx"
    "frontend\src\components\Step3VerificationMethod.tsx"
    "frontend\src\components\Step4BillScan.tsx"
    "frontend\src\components\Step4IdScan.tsx"
    "frontend\src\components\Step5FaceVerification.tsx"
    "frontend\src\components\Upload.tsx"
    "frontend\src\lib\AuthContext.tsx"
    "frontend\src\lib\api.ts"
) DO (
    set "fullPath=%rootPath%%%~F"
    if exist "!fullPath!" (
        del /F /Q "!fullPath!"
        if not errorlevel 1 (
            echo [Removed] %%~F
            set /a removedCount+=1
        ) else (
            echo [FAILED to remove] %%~F
        )
    ) else (
        echo [Not Found] %%~F
        set /a notFoundCount+=1
    )
)

echo.
echo Checking for empty directories...
echo.

REM --- Loop through and remove specified directories if they are empty ---
FOR %%D IN (
    "frontend\src\pages"
    "frontend\src\components"
    "frontend\src\lib"
    "backend\app\schemas"
) DO (
    set "fullPath=%rootPath%%%~D"
    if exist "!fullPath!\" (
        rem Attempt to remove the directory. rd fails if the directory is not empty.
        rd "!fullPath!" 2>nul
        if not errorlevel 1 (
            echo [Removed empty directory] %%~D
        ) else (
            echo [Not empty, keeping] %%~D
        )
    )
)

echo.
echo ===========================================
echo Cleanup Summary:
echo   Files removed: !removedCount!
echo   Files not found: !notFoundCount!
echo ===========================================
echo.
echo Cleanup complete!
echo.
echo Next steps:
echo   1. cd frontend ^&^& npm install
echo   2. Run backend and frontend servers
echo   3. Test the application at http://localhost:5173
echo.

endlocal
