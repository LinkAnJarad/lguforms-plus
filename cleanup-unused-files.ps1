# Cleanup Script for Minimal Version
# This script removes files that are no longer needed after the revamp

Write-Host "🧹 SmartBarangay Auto-Fill - Cleanup Unused Files" -ForegroundColor Cyan
Write-Host ""

$rootPath = Split-Path -Parent $PSScriptRoot

# Files to remove
$filesToRemove = @(
    # Backend - API routes
    "backend\app\api\v1\auth.py",
    "backend\app\api\v1\uploads.py",
    "backend\app\api\v1\ai.py",
    "backend\app\api\v1\health.py",
    
    # Backend - Models
    "backend\app\models\user.py",
    "backend\app\models\submission.py",
    
    # Backend - Services
    "backend\app\services\auth_service.py",
    "backend\app\services\storage_service.py",
    
    # Backend - Dependencies
    "backend\app\dependencies\auth.py",
    "backend\app\dependencies\database.py",
    
    # Backend - Core
    "backend\app\core\db.py",
    "backend\app\core\security.py",
    
    # Backend - Schemas
    "backend\app\schemas\auth.py",
    "backend\app\schemas\submission.py",
    "backend\app\schemas\user.py",
    
    # Frontend - Pages
    "frontend\src\pages\Login.tsx",
    "frontend\src\pages\Register.tsx",
    "frontend\src\pages\Dashboard.tsx",
    "frontend\src\pages\SubmitForm.tsx",
    "frontend\src\pages\AdminReview.tsx",
    "frontend\src\pages\TestExtraction.tsx",
    "frontend\src\pages\TestPdfAutoFill.tsx",
    
    # Frontend - Components
    "frontend\src\components\Layout.tsx",
    "frontend\src\components\LoginForm.tsx",
    "frontend\src\components\SignupForm.tsx",
    "frontend\src\components\Step1BasicInfo.tsx",
    "frontend\src\components\Step2VerificationCode.tsx",
    "frontend\src\components\Step3VerificationMethod.tsx",
    "frontend\src\components\Step4BillScan.tsx",
    "frontend\src\components\Step4IdScan.tsx",
    "frontend\src\components\Step5FaceVerification.tsx",
    "frontend\src\components\Upload.tsx",
    
    # Frontend - Lib
    "frontend\src\lib\AuthContext.tsx",
    "frontend\src\lib\api.ts"
)

$removedCount = 0
$notFoundCount = 0

Write-Host "Checking files to remove..." -ForegroundColor Yellow
Write-Host ""

foreach ($file in $filesToRemove) {
    $fullPath = Join-Path $rootPath $file
    
    if (Test-Path $fullPath) {
        try {
            Remove-Item $fullPath -Force
            Write-Host "✓ Removed: $file" -ForegroundColor Green
            $removedCount++
        }
        catch {
            Write-Host "✗ Failed to remove: $file" -ForegroundColor Red
            Write-Host "  Error: $_" -ForegroundColor Red
        }
    }
    else {
        Write-Host "⊘ Not found: $file" -ForegroundColor DarkGray
        $notFoundCount++
    }
}

# Remove empty directories
$emptyDirs = @(
    "frontend\src\pages",
    "frontend\src\components",
    "frontend\src\lib",
    "backend\app\schemas"
)

Write-Host ""
Write-Host "Checking for empty directories..." -ForegroundColor Yellow

foreach ($dir in $emptyDirs) {
    $fullPath = Join-Path $rootPath $dir
    
    if (Test-Path $fullPath) {
        $items = Get-ChildItem $fullPath -File
        if ($items.Count -eq 0) {
            try {
                Remove-Item $fullPath -Force -Recurse
                Write-Host "✓ Removed empty directory: $dir" -ForegroundColor Green
            }
            catch {
                Write-Host "✗ Failed to remove directory: $dir" -ForegroundColor Red
            }
        }
        else {
            Write-Host "⊘ Directory not empty, keeping: $dir" -ForegroundColor DarkGray
        }
    }
}

Write-Host ""
Write-Host "═══════════════════════════════════════" -ForegroundColor Cyan
Write-Host "Cleanup Summary:" -ForegroundColor Cyan
Write-Host "  Files removed: $removedCount" -ForegroundColor Green
Write-Host "  Files not found: $notFoundCount" -ForegroundColor DarkGray
Write-Host "═══════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "✅ Cleanup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. cd frontend && npm install" -ForegroundColor White
Write-Host "  2. Run backend and frontend servers" -ForegroundColor White
Write-Host "  3. Test the application at http://localhost:5173" -ForegroundColor White
Write-Host ""
