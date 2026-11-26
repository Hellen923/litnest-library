@echo off
echo ===============================================
echo   LitNest Library - Quick Setup Script
echo ===============================================
echo.

REM Create images folder structure
echo [1/3] Creating folder structure...
if not exist "images" mkdir images
if not exist "images\covers" mkdir images\covers
echo     ✓ Folders created

REM Copy book covers from original location
echo.
echo [2/3] Copying book covers...
if exist "..\lit-imagescovers\media\covers" (
    xcopy "..\lit-imagescovers\media\covers\*.jpg" "images\covers\" /Y /Q 2>nul
    xcopy "..\lit-imagescovers\media\covers\*.jpeg" "images\covers\" /Y /Q 2>nul
    xcopy "..\lit-imagescovers\media\covers\*.png" "images\covers\" /Y /Q 2>nul
    echo     ✓ Covers copied successfully
) else (
    echo     ⚠ Source folder not found - covers will use gradient fallbacks
)

REM Test if files exist
echo.
echo [3/3] Verifying setup...
if exist "index.html" (
    echo     ✓ index.html found
) else (
    echo     ✗ index.html not found!
)

if exist "library.html" (
    echo     ✓ library.html found
) else (
    echo     ✗ library.html not found!
)

if exist "book.html" (
    echo     ✓ book.html found
) else (
    echo     ✗ book.html not found!
)

if exist "js\data.js" (
    echo     ✓ data.js found
) else (
    echo     ✗ data.js not found!
)

echo.
echo ===============================================
echo   Setup Complete!
echo ===============================================
echo.
echo Next steps:
echo   1. Open index.html in your browser to test
echo   2. Check DEPLOYMENT.md for deployment options
echo   3. Deploy to Netlify when ready!
echo.
echo For local testing:
echo   - Just double-click index.html, or
echo   - Use: python -m http.server 8000
echo.
pause
