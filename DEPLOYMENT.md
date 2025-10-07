# 🦷 SmileCare Deployment Guide

## Quick Start (Local Development)

### Option 1: Development Mode (Recommended for testing)
```bash
# Run this command to start both servers
start.bat
```
- Backend: http://localhost:5000
- Frontend: http://localhost:3000
- Admin Panel: http://localhost:5000/admin

### Option 2: Production Mode (For external access)
```bash
# Run this command for production build
setup-production.bat
```
- Website: http://localhost:5000
- Admin Panel: http://localhost:5000/admin

## External Access Setup

### 1. Find Your IP Address
```cmd
ipconfig
```
Look for your IPv4 Address (e.g., 192.168.1.100)

### 2. Configure Firewall
- Open Windows Firewall
- Allow port 5000 for inbound connections
- Or temporarily disable firewall for testing

### 3. Share Your Website
Your website will be accessible at:
- `http://YOUR_IP_ADDRESS:5000`
- Example: `http://192.168.1.100:5000`

## Environment Variables
Update `.env` file with your API keys:
```
JWT_SECRET=dental_care_secret_key_2024
NEWS_API_KEY=your_news_api_key_here
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
PORT=5000
```

## Features Available
✅ User Registration/Login
✅ Daily Dental Tips
✅ Activity Tracking
✅ Symptom Checker
✅ Dental News
✅ Nutrition Guide
✅ Dentist Finder
✅ Kids Brushing Guide
✅ Admin Dashboard

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Dependencies Issues
```bash
# Clean install
rmdir /s node_modules
del package-lock.json
npm install
```

### Database Issues
- Delete `dental_care.db` file to reset database
- Restart server to recreate tables

## Production Deployment Options

### Heroku
1. Create Heroku app
2. Set environment variables
3. Deploy with Git

### Vercel (Frontend only)
1. Build React app: `npm run build`
2. Deploy `client/build` folder

### DigitalOcean/AWS
1. Use production setup script
2. Configure reverse proxy (nginx)
3. Set up SSL certificate

## Support
- Check console logs for errors
- Visit admin panel for backend data
- Ensure all dependencies are installed