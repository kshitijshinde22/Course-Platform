# MERN Course Selling Platform

A full-stack course selling platform built with MongoDB, Express, React, and Node.js. This platform allows admins to manage courses and students to browse and view available courses.

## Features

### Admin Features
- ✅ Admin login and logout
- ✅ Add new courses (title, description, price)
- ✅ View all courses
- ✅ Delete courses
- ✅ Secure authentication with JWT

### Student Features
- ✅ Student registration
- ✅ Student login and logout
- ✅ View all available courses
- ✅ Secure authentication with JWT

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (MongoDB Atlas)
- **Authentication**: JWT (JSON Web Tokens)
- **Deployment**: Netlify (Frontend), MongoDB Atlas (Database)

## Project Structure

```
.
├── backend/
│   ├── index.js              # Express server entry point
│   ├── models/
│   │   ├── User.js           # User model (Admin/Student)
│   │   └── Course.js         # Course model
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── admin.js          # Admin routes
│   │   └── student.js        # Student routes
│   ├── middleware/
│   │   └── auth.js           # JWT authentication middleware
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React Context (Auth)
│   │   └── App.js            # Main app component
│   └── package.json
├── netlify.toml              # Netlify configuration
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier works)
- Netlify account (for frontend deployment)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_jwt_key_here
```

4. Set up MongoDB Atlas:
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Create a database user
   - Whitelist your IP address (or use 0.0.0.0/0 for development)
   - Get your connection string and replace `your_mongodb_atlas_connection_string` in `.env`

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update the API base URL in `frontend/src/context/AuthContext.js` and other API calls if your backend is hosted elsewhere (for production).

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Deployment

### Backend Deployment

For the backend, you can deploy to:
- **Heroku** (recommended for free tier)
- **Railway**
- **Render**
- **Vercel** (with serverless functions)

#### Heroku Deployment Example:

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set PORT=5000
```
5. Deploy: `git push heroku main`

### Frontend Deployment (Netlify)

1. **Option 1: Netlify CLI**
   ```bash
   npm install -g netlify-cli
   cd frontend
   npm run build
   netlify deploy --prod
   ```

2. **Option 2: GitHub Integration**
   - Push your code to GitHub
   - Go to [Netlify](https://www.netlify.com)
   - Click "New site from Git"
   - Connect your repository
   - Build settings:
     - Base directory: `frontend`
     - Build command: `npm install && npm run build`
     - Publish directory: `frontend/build`
   - Add environment variables:
     - `REACT_APP_API_URL`: Your backend API URL (e.g., `https://your-backend.herokuapp.com`)

3. **Update API URLs for Production**
   - Update `frontend/src/context/AuthContext.js` and all API calls to use `process.env.REACT_APP_API_URL` or your production backend URL

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account
2. Create a new cluster (free tier M0)
3. Create a database user
4. Whitelist IP addresses (0.0.0.0/0 for all IPs in development)
5. Get connection string and add to backend `.env`

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
```

### Frontend (Netlify Environment Variables)
```
REACT_APP_API_URL=https://your-backend-url.herokuapp.com
```

## API Endpoints

### Authentication
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/admin/logout` - Admin logout
- `POST /api/auth/student/register` - Student registration
- `POST /api/auth/student/login` - Student login

### Admin Routes (Protected)
- `GET /api/admin/courses` - Get all courses
- `POST /api/admin/courses` - Create a new course
- `PUT /api/admin/courses/:id` - Update a course
- `DELETE /api/admin/courses/:id` - Delete a course

### Student Routes (Protected)
- `GET /api/student/courses` - Get all courses

## Default Admin Account

To create an admin account, you can:
1. Use MongoDB Compass or Atlas UI to manually create a user with `role: 'admin'`
2. Or use the registration endpoint and manually update the role in the database

Example admin user in MongoDB:
```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "hashed_password",
  "role": "admin"
}
```

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected routes with role-based access
- ✅ CORS enabled for frontend-backend communication
- ✅ Environment variables for sensitive data

## Future Enhancements

- Course enrollment functionality
- Payment integration
- Course content (videos, materials)
- Student progress tracking
- Admin analytics dashboard
- Email notifications
- Course categories and search
- User profile management

## License

MIT License

## Support

For issues or questions, please open an issue in the repository.

