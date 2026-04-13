# Quick Start Guide for VS Code

Follow these steps to set up and run the Study Planner application in VS Code.

## Prerequisites
- Node.js installed (v14+)
- MongoDB running locally or MongoDB Atlas account
- VS Code installed

## Step 1: Open Project in VS Code
1. Open VS Code
2. Open the `study plan` folder: `File > Open Folder`
3. Terminal should be at project root

## Step 2: Setup Backend

### Terminal 1 - Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start MongoDB (if using local MongoDB)
# On macOS: brew services start mongodb-community
# On Windows: mongod (in separate terminal)
# On Linux: sudo systemctl start mongod

# Start backend server
npm run dev
```

✅ You should see: `Server running on port 5000`

## Step 3: Setup Frontend

### Terminal 2 - Frontend Setup (new terminal in VS Code)
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start React development server
npm run dev
```

✅ Browser should open automatically or go to `http://localhost:3000`

## Step 4: Test the Application

### Login Page
1. Navigate to http://localhost:3000/login
2. Click "Demo Login" for quick access
   - Email: demo@example.com
   - Password: password123

### Or Register New Account
1. Go http://localhost:3000/register
2. Fill in registration form
3. Click "Create Account"

### Explore Features
- **Dashboard**: View stats, charts, log study sessions
- **Goals**: Create and track learning goals
- **Profile**: View achievements and badges
- **Settings**: Toggle dark mode, manage preferences

## Keyboard Shortcuts

- `Ctrl + Shift + `` (backtick) - Toggle terminal in VS Code
- `Ctrl + J` - Toggle integrated terminal

## Common Issues & Fixes

### Issue: MongoDB Connection Error
**Solution:**
```bash
# Make sure MongoDB is running
# macOS: brew services start mongodb-community
# Windows: Run mongod in separate terminal
# Linux: sudo systemctl start mongod
```

### Issue: Port 5000/3000 Already in Use
**Solution:**
```bash
# Change port in backend/.env
PORT=5001

# Or kill the process
# Windows: netstat -ano | findstr :5000
# macOS/Linux: lsof -i :5000 && kill -9 <PID>
```

### Issue: Modules Not Found
**Solution:**
```bash
# Clear and reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: API Connection Errors
**Solution:**
- Ensure backend is running on port 5000
- Check .env files in both backend and frontend
- Clear browser cache and local storage

## Development Workflow

### Making Changes
1. **Backend changes**: Hot reload with nodemon (automatic)
2. **Frontend changes**: Auto refresh in browser (automatic)
3. **Database changes**: Restart backend if needed


## Useful Commands

```bash
# Backend
npm run dev          # Start development server
npm start            # Start production server
npm test             # Run tests (if configured)

# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm test             # Run tests
```

## Project URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000/api |
| Health Check | http://localhost:5000/api/health |

## Database

### MongoDB Local Connection
```
mongodb://localhost:27017/study-planner
```

### View Database with MongoDB Compass
1. Download MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Browse `study-planner` database
4. View collections: Users, StudyPlans, Progress, Goals

## Performance Tips

- Use VS Code Extensions:
  - Thunder Client or REST Client for API testing
  - MongoDB for MongoDB Atlas
  - ES7+ React/Redux/React-Native snippets

- Set up debugger in VS Code for backend:
  - Add breakpoints
  - Press F5 to debug

## Next Steps

1. ✅ Setup backend and frontend
2. ✅ Create your account
3. ✅ Log your first study session
4. ✅ Create learning goals
5. ✅ Track your progress
6. ✅ Explore all features

## Getting Help

- Check console for errors: `F12` or `Ctrl+Shift+I`
- Check browser DevTools Network tab
- Review backend logs in terminal
- Check `.env` files configuration

## Deployment (Future)

When ready to deploy:
- Backend: Heroku, Railway, or Vercel
- Frontend: Netlify or Vercel
- Database: MongoDB Atlas

---

**Ready to start learning? Happy coding! 🚀**
