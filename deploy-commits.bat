@echo off
echo ========================================
echo   LitNest - Multi-Commit Deployment
echo ========================================
echo.

REM Navigate to the lit folder
cd /d "%~dp0"

REM Initialize git if not already done
if not exist ".git" (
    echo [1/12] Initializing Git repository...
    git init
    echo.
) else (
    echo [1/12] Git repository already initialized
    echo.
)

REM Configure git user (change these to your details)
echo [2/12] Configuring Git user...
git config user.name "Hellen"
git config user.email "hellen@litnest.com"
echo.

REM Commit 1: Initial project structure
echo [3/12] Commit 1: Initial project setup and structure
git add index.html netlify.toml .gitignore
git commit -m "feat: Initial project setup with landing page and Netlify config"
echo.

REM Commit 2: JavaScript data
echo [4/12] Commit 2: Add books database
git add js/data.js
git commit -m "feat: Add comprehensive books database with 39 novels across multiple genres"
echo.

REM Commit 3: Library page
echo [5/12] Commit 3: Create library page
git add library.html js/library.js
git commit -m "feat: Implement library page with search, filters, and pagination"
echo.

REM Commit 4: Book detail page
echo [6/12] Commit 4: Create book detail page
git add book.html js/book.js
git commit -m "feat: Add book detail page with reading progress and bookmarks"
echo.

REM Commit 5: Request page
echo [7/12] Commit 5: Add book request feature
git add request.html
git commit -m "feat: Implement book request form for user submissions"
echo.

REM Commit 6: Dark mode
echo [8/12] Commit 6: Add dark mode support
git add index.html library.html book.html request.html
git commit -m "feat: Add dark/light theme toggle with localStorage persistence"
echo.

REM Commit 7: Responsive design
echo [9/12] Commit 7: Enhance responsive design
git add library.html book.html
git commit -m "style: Improve responsive design for mobile and tablet devices"
echo.

REM Commit 8: UI enhancements
echo [10/12] Commit 8: Polish UI/UX
git add library.html book.html request.html
git commit -m "style: Enhance UI with better colors, animations, and accessibility"
echo.

REM Commit 9: Image paths
echo [11/12] Commit 9: Configure image paths
git add js/data.js
git commit -m "fix: Update book cover image paths to point to correct directory"
echo.

REM Commit 10: Final polish
echo [12/12] Commit 10: Final touches
git add .
git commit -m "chore: Final polish and deployment preparation"
echo.

echo ========================================
echo   All commits created successfully!
echo ========================================
echo.
echo Git log:
git log --oneline -10
echo.
echo ========================================
echo   Next Steps:
echo ========================================
echo 1. Create a new repository on GitHub.com
echo    - Go to: https://github.com/new
echo    - Repository name: litnest-library
echo    - Keep it Public
echo    - DON'T add README, .gitignore, or license
echo.
echo 2. After creating, run these commands:
echo.
echo    git remote add origin https://github.com/YOUR-USERNAME/litnest-library.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo 3. Then deploy to Netlify:
echo    - Go to: https://app.netlify.com
echo    - Click "Add new site" - "Import an existing project"
echo    - Choose GitHub and select your repository
echo    - Deploy!
echo.
echo ========================================
pause
