# ✅ Setup Verification Checklist

Complete this checklist to ensure your StudyPlan application is working correctly.

## Pre-Check
- [ ] Node.js v14+ installed: `node -v`
- [ ] npm installed: `npm -v`
- [ ] MongoDB running locally or MongoDB Atlas configured
- [ ] VS Code installed
- [ ] Project extracted to: `c:\Users\siddh\OneDrive\Desktop\study plan`

## Backend Setup

### Installation
- [ ] Navigated to `backend` folder
- [ ] Ran `npm install` successfully
- [ ] No installation errors in console
- [ ] `node_modules` folder created

### Configuration
- [ ] `.env` file exists in backend folder
- [ ] `MONGODB_URI` is set correctly
- [ ] `JWT_SECRET` is configured
- [ ] `PORT=5000` is set

### Database
- [ ] MongoDB running (check with `mongo` or MongoDB Compass)
- [ ] Can connect to MongoDB locally or Atlas
- [ ] Database `study-planner` will be created automatically

### Server Start
- [ ] Ran `npm run dev`
- [ ] See output: `Server running on port 5000`
- [ ] See output: `MongoDB Connected: localhost` or your Atlas URL
- [ ] No error messages in terminal
- [ ] Server stays running (doesn't crash)

### API Health Check
- [ ] Open browser: `http://localhost:5000/api/health`
- [ ] See JSON response: `{"message":"Server is running"}`
- [ ] Response time < 100ms

## Frontend Setup

### Installation
- [ ] Opened new terminal in VS Code
- [ ] Navigated to `frontend` folder
- [ ] Ran `npm install` successfully
- [ ] No installation errors in console
- [ ] `node_modules` folder created

### Configuration
- [ ] `.env` file exists in frontend folder
- [ ] `REACT_APP_API_URL=http://localhost:5000/api` is set

### Server Start
- [ ] Ran `npm run dev`
- [ ] Browser opened automatically to `http://localhost:3000`
- [ ] See React logo or landing page
- [ ] No critical errors in console

## User Authentication

### Registration
- [ ] Navigate to `http://localhost:3000/register`
- [ ] Form displays correctly
- [ ] Can enter username, email, password
- [ ] "Create Account" button works
- [ ] Registration completes successfully
- [ ] Redirects to dashboard

### Login
- [ ] Navigate to `http://localhost:3000/login`
- [ ] See "Demo Login" button
- [ ] Click "Demo Login" 
- [ ] Successfully logged in with demo@example.com
- [ ] Redirected to dashboard
- [ ] User name appears in navbar
- [ ] Token saved in Browser DevTools → Application → Local Storage

## Dashboard Features

### Page Load
- [ ] Dashboard loads without errors
- [ ] See sidebar navigation
- [ ] See top navigation bar
- [ ] All sections display

### Statistics Cards
- [ ] See 5 stat cards at top
- [ ] "Total Points" shows a number
- [ ] "Current Streak" shows a number
- [ ] "Study Hours" shows a number
- [ ] "Today's Hours" shows 0 or a number
- [ ] "Badges" count displays

### Charts
- [ ] Line chart loads (Study Hours)
- [ ] Bar chart loads (Performance)
- [ ] Charts have proper labels and axes
- [ ] Charts render without console errors

### Log Session Button
- [ ] See "Log Study Session" button
- [ ] Click button
- [ ] Modal/form opens
- [ ] Can enter subject name, hours, performance score
- [ ] Can submit form
- [ ] Session logs successfully
- [ ] Form clears after submission
- [ ] Toast notification appears

## Navigation

### Sidebar
- [ ] Sidebar visible on desktop (no toggle needed)
- [ ] Can see: Dashboard, Goals, Profile, Settings
- [ ] Can click menu items
- [ ] Active page highlighted
- [ ] Logout button at bottom
- [ ] Mobile: hamburger menu appears

### Top Navbar
- [ ] See user welcome message
- [ ] See notification bell icon
- [ ] See theme toggle (sun/moon icon)
- [ ] Theme toggle works (background changes)
- [ ] See user avatar

## Goals Page

### List Goals
- [ ] Navigate to Goals page
- [ ] See "New Goal" button
- [ ] Page displays (empty or with existing goals)

### Create Goal
- [ ] Click "New Goal" button
- [ ] Modal opens with form
- [ ] Can enter goal title
- [ ] Can select category (academic, skill, hobby, health)
- [ ] Can enter target date
- [ ] Can select priority (low, medium, high)
- [ ] Can click "Create" button
- [ ] Goal appears in list
- [ ] See progress bar with 0%

### Goal Actions
- [ ] Can click "Complete" button on goal
- [ ] Goal status updates
- [ ] Can click "Delete" button
- [ ] Goal is removed from list
- [ ] See confirmation/toast message

## Profile Page

### Profile Display
- [ ] Navigate to Profile page
- [ ] See user avatar
- [ ] See username displayed
- [ ] See email address
- [ ] See statistics cards

### Edit Profile
- [ ] Click "Edit Profile" button
- [ ] Form becomes editable
- [ ] Can change username
- [ ] Can save changes
- [ ] Changes persist on refresh

## Settings Page

### Dark Mode
- [ ] Navigate to Settings page
- [ ] See "Dark Mode" toggle section
- [ ] Click toggle button
- [ ] Background changes to dark
- [ ] Text becomes light
- [ ] Toggle again
- [ ] Returns to light mode
- [ ] Setting persists on refresh

### Other Settings
- [ ] See Notifications section
- [ ] See Privacy & Data section
- [ ] See About section with version

## API Integration Tests

### API Calls Working
- [ ] Open DevTools (F12)
- [ ] Go to Network tab
- [ ] Login - see POST request to `/api/auth/login`
- [ ] Response status 200 with token
- [ ] Dashboard load - see GET requests
- [ ] Create goal - see POST request to `/api/goals`
- [ ] Response status 201

### Error Handling
- [ ] Try submitting empty form
- [ ] See validation error message
- [ ] Try logging in with wrong credentials
- [ ] See "Invalid credentials" error
- [ ] Errors don't crash the app

## Responsive Design

### Desktop (1920x1080)
- [ ] All content visible
- [ ] Sidebar always visible
- [ ] Charts display full width
- [ ] No horizontal scrolling needed

### Tablet (768px)
- [ ] Sidebar hidden, hamburger visible
- [ ] Grid layouts adjust
- [ ] Charts responsive
- [ ] Touch-friendly buttons

### Mobile (375px)
- [ ] Single column layout
- [ ] Sidebar accessible via hamburger
- [ ] Charts stacked vertically
- [ ] Text readable without zoom
- [ ] Buttons easily tappable

## Performance

### Load Time
- [ ] Frontend loads in < 2 seconds
- [ ] Dashboard data loads in < 1 second
- [ ] Charts render smoothly with animation
- [ ] No lag when scrolling

### Console Errors
- [ ] Press F12 → Console tab
- [ ] No red error messages
- [ ] Only info/warning messages acceptable
- [ ] No "Cannot find module" errors

## Database

### Data Persistence
- [ ] Log out (Sidebar → Logout)
- [ ] Log back in with same account
- [ ] All data still there
- [ ] Streak count preserved
- [ ] Goals still visible

### MongoDB Check
- [ ] Open MongoDB Compass
- [ ] Connect to `mongodb://localhost:27017`
- [ ] See `study-planner` database
- [ ] See collections: Users, StudyPlans, Progress, Goals
- [ ] Collections have documents

## Final Verification

### Complete Workflow
- [ ] Register new account
- [ ] Log into new account
- [ ] Create a study plan (in backend data)
- [ ] Log a study session
- [ ] Verify points increase
- [ ] Create a goal
- [ ] Update goal progress
- [ ] Mark goal complete
- [ ] Check profile shows stats
- [ ] Logout and login again
- [ ] All data persists

### End-to-End Test
- [ ] Start fresh session
- [ ] Log 3 study sessions
- [ ] Verify hours add up on dashboard
- [ ] Verify streak increases if consecutive days
- [ ] Verify performance chart shows data
- [ ] Create and complete 5 goals
- [ ] Check pie chart updates
- [ ] Verify badges appear if earned

---

## ✅ All Checks Passed?

If you've checked all boxes above, **Congratulations! 🎉**

Your StudyPlan application is fully functional and ready to use.

---

## ⚠️ Common Issues During Setup

**Issue: Backend won't start**
- Solution: Check MongoDB is running, check .env file

**Issue: Frontend blank page**
- Solution: Check backend is running, clear localStorage, refresh browser

**Issue: Can't connect to API**
- Solution: Check REACT_APP_API_URL in frontend/.env, verify backend port

**Issue: Module not found**
- Solution: Run `npm install` again, delete node_modules and package-lock.json

---

## 🎓 Next Steps

1. Explore the dashboard features
2. Create multiple study plans
3. Log study sessions regularly
4. Set and achieve goals
5. Check your progress charts
6. Earn badges by maintaining streaks
7. Customize with dark mode

---

**Ready to start studying? Let's go! 🚀**
