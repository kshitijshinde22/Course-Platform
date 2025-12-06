# Quick Deployment Guide - Make Your App Live!

Follow these steps to deploy your MERN Course Platform so it's accessible from anywhere!

## Overview

- **Frontend**: Deploy to Netlify (FREE, easy, automatic)
- **Backend**: Deploy to Railway or Render (FREE tier available)
- **Database**: Use MongoDB Atlas (FREE tier)

---

## Step 1: Set Up MongoDB Atlas (Database)

### 1.1 Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for FREE account
3. Create a FREE cluster (M0 Sandbox)
4. Wait 2-3 minutes for cluster to be created

### 1.2 Configure Database Access
1. Click "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create username and password (SAVE THESE!)
5. Set privileges to "Atlas admin"
6. Click "Add User"

### 1.3 Configure Network Access
1. Click "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### 1.4 Get Connection String
1. Click "Database" → "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. It looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority`
5. Replace `<password>` with your database password
6. Replace `<dbname>` with `courseplatform`

**Example:**
```
mongodb+srv://myuser:mypassword123@cluster0.xxxxx.mongodb.net/courseplatform?retryWrites=true&w=majority
```

---

## Step 2: Deploy Backend (Railway - Recommended)

### Option A: Railway (Easiest)

1. **Sign up**: Go to https://railway.app
2. **Login with GitHub**
3. **New Project** → "Deploy from GitHub repo"
4. **Select your repository**
5. **Add Service** → "Empty Service"
6. **Settings**:
   - Root Directory: `backend`
   - Start Command: `npm start`
7. **Variables** (Environment Variables):
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string_here
   JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
   NODE_ENV=production
   FRONTEND_URL=https://your-netlify-site.netlify.app
   ```
8. **Deploy** - Railway will auto-deploy
9. **Get your backend URL**: Click on your service → "Settings" → "Generate Domain"
   - Example: `https://your-app.railway.app`

### Option B: Render (Alternative)

1. Go to https://render.com
2. Sign up with GitHub
3. **New** → "Web Service"
4. Connect your GitHub repository
5. **Settings**:
   - Name: `course-platform-backend`
   - Environment: `Node`
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Root Directory: (leave empty)
6. **Environment Variables**:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   NODE_ENV=production
   FRONTEND_URL=https://your-netlify-site.netlify.app
   ```
7. **Create Web Service**
8. Your backend URL: `https://your-app.onrender.com`

---

## Step 3: Deploy Frontend (Netlify)

### 3.1 Prepare Frontend

1. **Update API Configuration**:
   - The frontend will use `REACT_APP_API_URL` environment variable
   - We'll set this in Netlify

### 3.2 Deploy to Netlify

**Method 1: GitHub Integration (Recommended)**

1. **Push your code to GitHub** (if not already):
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Go to Netlify**: https://www.netlify.com
3. **Sign up/Login** (use GitHub)
4. **Add new site** → "Import an existing project"
5. **Connect to GitHub** → Select your repository
6. **Build settings**:
   - Base directory: `frontend`
   - Build command: `npm install && npm run build`
   - Publish directory: `frontend/build`
7. **Environment variables** (click "Show advanced" → "New variable"):
   ```
   REACT_APP_API_URL=https://your-backend-url.railway.app
   ```
   (Use your actual backend URL from Step 2)
8. **Deploy site**
9. **Your site URL**: `https://your-site-name.netlify.app`

**Method 2: Netlify CLI**

```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Navigate to frontend
cd frontend

# Build
npm run build

# Deploy
netlify deploy --prod

# Set environment variable
netlify env:set REACT_APP_API_URL https://your-backend-url.railway.app
```

---

## Step 4: Update CORS in Backend

After getting your Netlify URL, update backend CORS:

1. Go to your backend hosting (Railway/Render)
2. Add/Update environment variable:
   ```
   FRONTEND_URL=https://your-site-name.netlify.app
   ```
3. Redeploy backend (or it will auto-redeploy)

---

## Step 5: Create Admin User

After deployment, create an admin user:

### Option 1: Using MongoDB Atlas UI
1. Go to MongoDB Atlas → Your cluster → "Collections"
2. Select `courseplatform` database → `users` collection
3. Click "Insert Document"
4. Add:
   ```json
   {
     "name": "Admin",
     "email": "admin@example.com",
     "password": "$2a$10$hashed_password_here",
     "role": "admin"
   }
   ```
5. Generate password hash using: https://bcrypt-generator.com/
   - Enter password: `admin123`
   - Copy the hash
   - Use it in the password field

### Option 2: Using Script (Local)
1. Update your local `.env` with MongoDB Atlas connection string
2. Run: `npm run create-admin` (in backend folder)
3. The admin will be created in Atlas

---

## Step 6: Test Your Live App

1. **Frontend**: Visit your Netlify URL
2. **Test Admin Login**: Use admin credentials
3. **Test Student Registration**: Create a new student
4. **Test Course Enrollment**: Enroll in courses

---

## Quick Reference

### Your URLs:
- **Frontend**: `https://your-site.netlify.app`
- **Backend**: `https://your-app.railway.app` or `https://your-app.onrender.com`
- **Database**: MongoDB Atlas (cloud)

### Environment Variables:

**Backend (Railway/Render):**
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/courseplatform?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_32_chars_minimum
NODE_ENV=production
FRONTEND_URL=https://your-site.netlify.app
```

**Frontend (Netlify):**
```
REACT_APP_API_URL=https://your-backend.railway.app
```

---

## Troubleshooting

### Backend Issues:
- **"Cannot connect to MongoDB"**: Check MongoDB Atlas connection string
- **"CORS error"**: Update FRONTEND_URL in backend environment variables
- **"Port error"**: Ensure PORT is set correctly

### Frontend Issues:
- **"Cannot connect to server"**: Check REACT_APP_API_URL in Netlify
- **"Blank page"**: Check browser console (F12) for errors
- **"Build failed"**: Check Netlify build logs

### Common Fixes:
1. **Clear browser cache** after deployment
2. **Check environment variables** are set correctly
3. **Verify MongoDB IP whitelist** includes 0.0.0.0/0
4. **Check backend logs** in Railway/Render dashboard

---

## Free Tier Limits

- **Netlify**: 100GB bandwidth/month (plenty for small apps)
- **Railway**: $5 free credit/month
- **Render**: Free tier with some limitations (sleeps after inactivity)
- **MongoDB Atlas**: 512MB storage (enough for thousands of users)

---

## Next Steps After Deployment

1. ✅ Test all features work
2. ✅ Create admin user
3. ✅ Add some courses
4. ✅ Share your link!

Your app is now live and accessible from anywhere! 🎉

