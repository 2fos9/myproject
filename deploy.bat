@echo off
echo Publishing AI Tools Hub...
echo.

REM Check if Python is available for local server
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Starting local server...
    python -m http.server 8000
    echo.
    echo Your website is running at: http://localhost:8000
    echo Press Ctrl+C to stop the server
) else (
    echo Python not found. Please install Python or use alternative deployment methods.
    echo.
    echo Alternative deployment options:
    echo 1. Upload files to GitHub Pages
    echo 2. Use Netlify (drag and drop)
    echo 3. Use Vercel (import project)
    echo 4. Upload to traditional hosting provider
)

pause
