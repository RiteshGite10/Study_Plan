# StudyPlan - AI-Based Study Planner

A full-stack MERN application for intelligent study planning, goal tracking, and performance analysis.

## Features

✅ **Personalized Study Plans** - Create and manage custom study schedules
✅ **Performance Analysis** - Track progress with interactive charts
✅ **Goal Setting & Tracking** - Set goals with milestones and deadlines
✅ **Gamification** - Earn points, streaks, and badges
✅ **Distraction Detection** - Tab switching alerts during study sessions
✅ **Multiple User Support** - JWT authentication with user profiles
✅ **Dark/Light Mode** - Toggle theme preference
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Real-time Updates** - Instant dashboard updates

## Tech Stack

### Backend
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Security**: bcryptjs for password hashing
- **Validation**: express-validator

### Frontend
- **Library**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Charts**: Recharts
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Icons**: Heroicons & Lucide React
- **Notifications**: React Hot Toast

## Project Structure

```
study plan/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studyPlanController.js
│   │   ├── progressController.js
│   │   └── goalController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── StudyPlan.js
│   │   ├── Progress.js
│   │   └── Goal.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studyPlanRoutes.js
│   │   ├── progressRoutes.js
│   │   └── goalRoutes.js
│   ├── utils/
│   │   └── tokenUtils.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   ├── axiosConfig.js
    │   │   └── endpoints.js
    │   ├── components/
    │   │   ├── Button.js
    │   │   ├── Card.js
    │   │   ├── Input.js
    │   │   ├── Badge.js
    │   │   ├── Stat.js
    │   │   ├── Loading.js
    │   │   ├── Navbar.js
    │   │   ├── Sidebar.js
    │   │   ├── Layout.js
    │   │   ├── ProtectedRoute.js
    │   │   ├── StudyHoursChart.js
    │   │   ├── PerformanceChart.js
    │   │   └── GoalCompletionChart.js
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── ThemeContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── Goals.js
    │   │   ├── Profile.js
    │   │   └── Settings.js
    │   ├── utils/
    │   │   ├── hooks.js
    │   │   ├── helpers.js
    │   │   └── customHooks.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .env
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Edit `.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/study-planner
   JWT_SECRET=your_jwt_secret_key_change_in_production
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB** (if local)
   ```bash
   mongod
   ```

5. **Run the server**
   ```bash
   npm run dev
   ```
   
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API URL** (optional, already set in `.env`)
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   App runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Study Plans
- `POST /api/study-plans` - Create study plan
- `GET /api/study-plans` - Get all study plans
- `GET /api/study-plans/:id` - Get single study plan
- `PUT /api/study-plans/:id` - Update study plan
- `DELETE /api/study-plans/:id` - Delete study plan
- `GET /api/study-plans/performance` - Get performance analysis

### Progress
- `POST /api/progress` - Log study session
- `GET /api/progress` - Get all progress entries
- `GET /api/progress/stats/dashboard` - Get dashboard statistics

### Goals
- `POST /api/goals` - Create goal
- `GET /api/goals` - Get all goals
- `PUT /api/goals/:id` - Update goal
- `POST /api/goals/:id/milestone` - Add milestone
- `PUT /api/goals/:id/milestone` - Complete milestone
- `DELETE /api/goals/:id` - Delete goal

## Usage

### Login Credentials
For testing purposes, use:
- **Email**: demo@example.com
- **Password**: password123

Or create a new account via registration.

### Main Features

**Dashboard**
- View overall statistics (points, streak, study hours)
- Log study sessions with performance scores
- View interactive charts for progress analysis
- Check badges earned

**Goals**
- Create goals with categories and priorities
- Set target dates and milestones
- Track progress with visual indicators
- Mark goals as complete

**Profile**
- View and edit profile information
- Check earned badges and achievements
- Monitor study statistics

**Settings**
- Toggle dark/light mode
- Configure notifications
- Privacy and data management
- App information

## Database Collections

### Users
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  profilePic: String,
  totalPoints: Number,
  currentStreak: Number,
  longestStreak: Number,
  badges: [String],
  totalStudyHours: Number,
  lastStudyDate: Date,
  theme: String,
  createdAt: Date
}
```

### StudyPlans
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  subjects: Array,
  startDate: Date,
  endDate: Date,
  dailyGoalHours: Number,
  status: String,
  aiRecommendations: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Progress
```javascript
{
  userId: ObjectId,
  studyPlanId: ObjectId,
  date: Date,
  subjectName: String,
  hoursSpent: Number,
  topicsCompleted: [String],
  performanceScore: Number,
  distractions: Number,
  mood: String,
  pointsEarned: Number
}
```

### Goals
```javascript
{
  userId: ObjectId,
  title: String,
  description: String,
  category: String,
  targetDate: Date,
  status: String,
  priority: String,
  progress: Number,
  milestones: Array,
  createdAt: Date,
  completedAt: Date
}
```

## Gamification System

### Points
- 10 points per study hour
- Bonus points based on performance score
- Min: 0, Max: Unlimited

### Streaks
- +1 day for daily study sessions
- Resets if no session logged for 24 hours
- Tracked separately: current & longest

### Badges
- **Week Warrior**: 7-day streak
- **Month Master**: 30-day streak
- **Century Club**: 100+ total study hours

## Error Handling

All endpoints return appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

## Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes with auth middleware
- ✅ Environment variables for sensitive data
- ✅ CORS configuration for cross-origin requests
- ✅ Input validation and sanitization

## Performance Optimization

- Lazy loading of components
- Chart animations with Recharts
- Optimized API calls with Axios
- Responsive images and icons
- Efficient state management with Context API

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

**Port Already in Use**
- Change PORT in .env
- Or kill process: `lsof -i :5000` then `kill -9 <PID>`

### Frontend Issues

**API Connection Error**
- Ensure backend is running
- Check REACT_APP_API_URL in .env
- Verify CORS settings in backend

**Module Not Found**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Dark Mode Not Working**
- Clear browser cache
- Check localStorage for 'theme' key

## Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Connect to MongoDB Atlas
4. Deploy to Heroku/Railway/Vercel
5. Set environment variables on hosting platform

### Frontend
1. Build: `npm run build`
2. Deploy build folder to Netlify/Vercel/GitHub Pages
3. Set API URL to production backend
4. Enable HTTPS

## Future Enhancements

- [ ] AI-powered study recommendations
- [ ] Real-time collab study sessions
- [ ] Mobile app (React Native)
- [ ] Advanced analytics with ML
- [ ] Pomodoro timer integration
- [ ] Social features (leaderboards)
- [ ] Browser extension for tab tracking
- [ ] Email notifications
- [ ] Google Calendar synchronization
- [ ] Study material recommendations

## Contributing

Feel free to fork this project and submit pull requests.

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, please create an issue on GitHub or contact the development team.

---

**Happy Studying! 📚**
