@echo off
echo Setting up SmileCare for Production...
echo.

echo Step 1: Installing backend dependencies...
call npm install
if errorlevel 1 (
    echo Error installing backend dependencies!
    pause
    exit /b 1
)

echo.
echo Step 2: Installing frontend dependencies...
cd client
call npm install
if errorlevel 1 (
    echo Error installing frontend dependencies!
    pause
    exit /b 1
)

echo.
echo Step 3: Building React app for production...
call npm run build
if errorlevel 1 (
    echo Error building React app!
    pause
    exit /b 1
)

cd ..

echo.
echo Step 4: Starting production server...
echo Production build complete!
echo Starting server on port 5000...
echo.
echo Your website will be available at:
echo - Local: http://localhost:5000
echo - Network: http://YOUR_IP_ADDRESS:5000
echo - Admin Panel: http://localhost:5000/admin
echo.

set NODE_ENV=production
node server.js