# Troubleshooting Guide

## Backend Issues

### MongoDB Connection Fails
**Error**: `MongoNetworkError: connect ECONNREFUSED`

**Solution:**
1. Ensure MongoDB is running:
   - Windows: `mongod` in terminal
   - macOS: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
2. Check MONGODB_URI in `.env`
3. Try connecting directly: `mongo mongodb://localhost:27017`

### Port 5000 Already in Use
**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr 5000  # Windows

# Kill the process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# Or change port in .env
PORT=5001
```

### JWT Errors
**Error**: `JsonWebTokenError: invalid token`

**Possible Issues:**
- Token malformed or missing
- Token expired (expires in 30 days)
- Wrong JWT_SECRET in .env

**Solution:**
1. Login again to get new token
2. Check .env JWT_SECRET is consistent
3. Clear browser localStorage: `localStorage.clear()`

### Database Validation Errors
**Error**: `ValidationError: field is required`

**Solution:**
1. Check request payload includes all required fields
2. Verify data types match schema
3. Use Thunder Client to test API with correct payload

## Frontend Issues

### API Connection Error
**Error**: `Failed to fetch` or `Network Error`

**Solution:**
1. Ensure backend is running on port 5000
2. Check REACT_APP_API_URL in `.env`
3. Open DevTools (F12) → Network tab to see actual request
4. Verify CORS is enabled in backend

### Blank Page or Nothing Loads
**Error**: White screen, no content

**Solution:**
```bash
# Clear node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Or clear browser cache:
# DevTools → Settings → Storage → Clear all
```

### Dark Mode Not Persisting
**Issue**: Dark mode resets on refresh

**Solution:**
1. Check localStorage: Open DevTools → Application → Local Storage
2. Look for 'theme' key
3. If missing, click Settings → Dark Mode toggle
4. Check browser allows localStorage

### 404 Page Not Found
**Error**: "Page not found" on routes like /goals, /dashboard

**Possible Issues:**
1. Not logged in (redirects to /login)
2. Routes not configured correctly
3. Browser cache

**Solution:**
1. Login first
2. Check App.js has all routes defined
3. Clear cache: `Ctrl+Shift+Delete` (DevTools)

### Module Not Found Errors
```bash
# Error: Cannot find module 'react-hot-toast'

# Solution: Reinstall packages
npm install

# If specific package missing:
npm install react-hot-toast
```

### State Not Updating
**Issue**: User data not showing after login

**Solution:**
1. Check AuthContext provides token correctly
2. Verify localStorage has valid user data
3. Check API returns user object
4. Restart browser and clear storage

## Common API Errors

| Status | Issue | Solution |
|--------|-------|----------|
| 400 | Bad Request | Check request payload format |
| 401 | Unauthorized | Login or refresh token |
| 404 | Not Found | Check resource ID exists |
| 500 | Server Error | Check backend logs |

## Performance Issues

### Slow Build Time
```bash
# Frontend build slow
npm run build -- --profile  # Analyze bundle

# Install bundle analyzer
npm install --save-dev webpack-bundle-analyzer
```

### Slow Page Load
1. Check Network tab in DevTools
2. Reduce chart data points (limit to 30 days)
3. Enable compression in backend
4. Use React.memo for components

### High Memory Usage
```bash
# Clear cache and restart
rm -rf node_modules
npm install
```

## Development Tips

### Debug Backend
Add console logs:
```javascript
console.log('User Data:', user);
console.error('Connection Error:', error);
```

### Debug Frontend
1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for API calls
4. React DevTools extension helpful

### Test API Directly
Use Thunder Client or Postman:
1. Set URL: `http://localhost:5000/api/auth/login`
2. Set Headers: `Content-Type: application/json`
3. Set Body: `{"email":"demo@example.com","password":"password123"}`
4. Click Send

## Reset Application State

### Clear Everything
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install

# Database
# In MongoDB Compass: Right-click database → Drop Database

# Browser
# DevTools → Application → Clear all
```

## Safe Mode Checklist

When nothing works, try this in order:
- [ ] Restart backend server (Ctrl+C, npm run dev)
- [ ] Restart frontend server (Ctrl+C, npm run dev)
- [ ] Restart MongoDB
- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Clear localStorage (DevTools → Application → Clear all)
- [ ] Reinstall node_modules for one project
- [ ] Reinstall node_modules for both projects
- [ ] Check .env files have correct URLs
- [ ] Verify MongoDB is running with `mongod`
- [ ] Try incognito/private browser window
- [ ] Restart VS Code entirely

## Getting Help

1. **Check Error Message**: Read console errors carefully
2. **Check Network Tab**: See actual API response
3. **Check Backend Logs**: Look at terminal output
4. **Google Error**: Search error message exactly
5. **Check GitHub Issues**: Similar projects might have solutions
6. **Ask in Communities**: Stack Overflow, Reddit /r/learnprogramming

## Reporting Issues

When reporting bugs, include:
1. Error message (exact text)
2. Steps to reproduce
3. Screenshots/screen recording
4. Backend logs
5. Frontend console errors
6. Your OS and browser version
7. What you expected vs what happened

---

Still stuck? Double-check:
- Internet connection working?
- All ports are free (5000, 3000, 27017)?
- MongoDB running with sufficient space?
- Node.js version compatible?
- .env files properly configured?

**Good luck debugging! 🔧**
