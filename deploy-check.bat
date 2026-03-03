@echo off
echo ========================================
echo   CRM Deployment Pre-Check
echo ========================================
echo.

echo Checking Git status...
git status
echo.

echo ========================================
echo   Deployment Checklist:
echo ========================================
echo.
echo [1] Code changes committed to Git
echo [2] GitHub repository created and pushed
echo [3] Environment variables configured
echo [4] Database schema ready
echo [5] API URLs updated for production
echo.
echo ========================================
echo   Next Steps:
echo ========================================
echo.
echo 1. Push to GitHub:
echo    git add .
echo    git commit -m "Prepare for deployment"
echo    git push
echo.
echo 2. Deploy Backend to Railway:
echo    - Visit: https://railway.app
echo    - Deploy from GitHub repo
echo    - Add MySQL database
echo    - Configure environment variables
echo.
echo 3. Deploy Frontend to Vercel:
echo    - Visit: https://vercel.com
echo    - Import GitHub repo
echo    - Set root directory: client
echo    - Add REACT_APP_API_URL variable
echo.
echo Full guide: See DEPLOYMENT_GUIDE.md
echo.
pause
