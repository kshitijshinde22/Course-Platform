# Quick Start Guide

Get your MERN Course Platform up and running in minutes!

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB Atlas account (free) - [Sign up](https://www.mongodb.com/cloud/atlas)
- Git (optional)

## Step 1: Clone/Download the Project

If you have the project files, navigate to the project directory:
```bash
cd "Nexcore Assignment"
```

## Step 2: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (choose free M0 tier)
4. Wait 2-3 minutes for cluster creation
5. Click "Connect" → "Connect your application"
6. Copy the connection string
7. Replace `<password>` with your database password
8. Replace `<dbname>` with `courseplatform`

## Step 3: Backend Setup

1. Navigate to backend:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   # Windows (PowerShell)
   New-Item .env
   
   # Or manually create .env file with:
   ```

4. Add to `.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/courseplatform?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=development
   ```

5. Create admin user:
   ```bash
   npm run create-admin
   ```

6. Start backend:
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

Backend should be running on `http://localhost:5000`

## Step 4: Frontend Setup

1. Open a new terminal and navigate to frontend:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

Frontend should open automatically at `http://localhost:3000`

## Step 5: Test the Application

1. **Admin Login:**
   - Go to Admin Login page
   - Email: `admin@example.com`
   - Password: `admin123`

2. **Student Registration:**
   - Go to Student Register page
   - Fill in name, email, and password
   - Register and you'll be logged in automatically

3. **Add Courses (Admin):**
   - Login as admin
   - Click "Add Course"
   - Fill in title, description, and price
   - Submit

4. **View Courses (Student):**
   - Login as student
   - View all available courses

## Troubleshooting

### Backend won't start
- Check MongoDB connection string in `.env`
- Ensure MongoDB IP whitelist includes `0.0.0.0/0` (for development)
- Check if port 5000 is available

### Frontend won't start
- Check if Node.js is installed: `node --version`
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Check if port 3000 is available

### Can't connect to MongoDB
- Verify connection string format
- Check database user password
- Verify IP whitelist in MongoDB Atlas

### CORS errors
- Ensure backend is running
- Check CORS configuration in `backend/index.js`
- Verify `FRONTEND_URL` in backend `.env`

## Next Steps

- Deploy to production (see `DEPLOYMENT.md`)
- Customize the UI
- Add more features (enrollment, payments, etc.)

## Default Credentials

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**⚠️ Important:** Change the admin password after first login!

## Support

If you encounter issues:
1. Check the error messages in terminal
2. Check browser console (F12)
3. Verify all environment variables are set
4. Ensure MongoDB Atlas cluster is running

