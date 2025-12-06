# Deployment Guide

This guide will help you deploy the MERN Course Platform to production.

## Prerequisites

1. MongoDB Atlas account (free tier)
2. Netlify account (for frontend)
3. Backend hosting (Heroku, Railway, Render, etc.)

## Step 1: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a new cluster (choose free M0 tier)
4. Wait for cluster to be created (2-3 minutes)
5. Click "Connect" on your cluster
6. Choose "Connect your application"
7. Copy the connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)
8. Replace `<password>` with your database user password
9. Replace `<dbname>` with your database name (e.g., `courseplatform`)

## Step 2: Backend Deployment

### Option A: Heroku (Recommended)

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login to Heroku:
   ```bash
   heroku login
   ```
3. Navigate to backend directory:
   ```bash
   cd backend
   ```
4. Create Heroku app:
   ```bash
   heroku create your-app-name
   ```
5. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
   heroku config:set PORT=5000
   ```
6. Deploy:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   heroku git:remote -a your-app-name
   git push heroku main
   ```
7. Your backend will be available at: `https://your-app-name.herokuapp.com`

### Option B: Railway

1. Go to [Railway](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `PORT=5000`
6. Railway will auto-deploy

### Option C: Render

1. Go to [Render](https://render.com)
2. Sign up
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Settings:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
6. Add environment variables
7. Deploy

## Step 3: Frontend Deployment (Netlify)

### Option A: Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```
2. Navigate to frontend:
   ```bash
   cd frontend
   ```
3. Build the project:
   ```bash
   npm install
   npm run build
   ```
4. Login to Netlify:
   ```bash
   netlify login
   ```
5. Initialize and deploy:
   ```bash
   netlify init
   netlify deploy --prod
   ```
6. Add environment variable:
   - Go to Netlify dashboard → Site settings → Environment variables
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.herokuapp.com`

### Option B: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [Netlify](https://www.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Base directory: `frontend`
   - Build command: `npm install && npm run build`
   - Publish directory: `frontend/build`
6. Environment variables:
   - Click "Show advanced" → "New variable"
   - Key: `REACT_APP_API_URL`
   - Value: `https://your-backend-url.herokuapp.com`
7. Click "Deploy site"
8. Your site will be available at: `https://your-site-name.netlify.app`

## Step 4: Update CORS Settings

Update your backend `index.js` to allow your Netlify domain:

```javascript
const cors = require('cors');

const corsOptions = {
  origin: [
    'http://localhost:3000',
    'https://your-site-name.netlify.app'
  ],
  credentials: true
};

app.use(cors(corsOptions));
```

Or for development, you can use:
```javascript
app.use(cors()); // Allows all origins (use only in development)
```

## Step 5: Create Admin Account

After deployment, create an admin account:

1. Use MongoDB Atlas UI:
   - Go to your cluster → Collections
   - Create a new document in the `users` collection:
   ```json
   {
     "name": "Admin",
     "email": "admin@example.com",
     "password": "$2a$10$hashed_password_here",
     "role": "admin"
   }
   ```
   - Generate password hash using bcrypt (you can use an online tool or Node.js script)

2. Or use a script:
   Create `backend/scripts/createAdmin.js`:
   ```javascript
   const mongoose = require('mongoose');
   const User = require('../models/User');
   require('dotenv').config();

   mongoose.connect(process.env.MONGODB_URI)
     .then(async () => {
       const admin = new User({
         name: 'Admin',
         email: 'admin@example.com',
         password: 'admin123', // Will be hashed automatically
         role: 'admin'
       });
       await admin.save();
       console.log('Admin created successfully');
       process.exit(0);
     })
     .catch(err => {
       console.error(err);
       process.exit(1);
     });
   ```
   Run: `node backend/scripts/createAdmin.js`

## Step 6: Verify Deployment

1. **Backend**: Visit `https://your-backend-url.herokuapp.com/api/admin/courses` (should return empty array or error if not authenticated)
2. **Frontend**: Visit your Netlify URL
3. Test admin login
4. Test student registration
5. Test adding courses

## Troubleshooting

### Backend Issues

- **MongoDB Connection Error**: Check your connection string and IP whitelist
- **CORS Error**: Update CORS settings to include your frontend URL
- **Port Error**: Ensure PORT is set correctly in environment variables

### Frontend Issues

- **API Not Found**: Check `REACT_APP_API_URL` environment variable
- **Build Fails**: Check Node version (should be 18+)
- **Blank Page**: Check browser console for errors

### Common Solutions

1. Clear browser cache
2. Check environment variables are set correctly
3. Verify MongoDB connection string
4. Check backend logs for errors
5. Ensure all dependencies are installed

## Security Checklist

- [ ] Use strong JWT_SECRET (minimum 32 characters)
- [ ] Use strong MongoDB password
- [ ] Restrict MongoDB IP whitelist in production
- [ ] Use HTTPS (automatic with Netlify/Heroku)
- [ ] Don't commit `.env` files
- [ ] Use environment variables for all secrets

## Support

If you encounter issues:
1. Check backend logs (Heroku: `heroku logs --tail`)
2. Check Netlify build logs
3. Check browser console for frontend errors
4. Verify all environment variables are set

