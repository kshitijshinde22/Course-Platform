# Setting Up Local MongoDB

Since you have MongoDB installed locally, follow these steps:

## Step 1: Verify MongoDB is Running

MongoDB service is already running on your system! ✅

## Step 2: Create .env File

1. Navigate to the `backend` folder
2. Create a new file named `.env` (not `.env.txt`, just `.env`)
3. Copy and paste this content:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/courseplatform
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_change_this_in_production
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## Step 3: Install Backend Dependencies

Open PowerShell in the backend folder and run:

```powershell
npm install
```

## Step 4: Create Admin User

After installing dependencies, create the default admin user:

```powershell
npm run create-admin
```

This will create:
- Email: `admin@example.com`
- Password: `admin123`

## Step 5: Start the Backend Server

```powershell
npm start
```

Or for development with auto-reload:

```powershell
npm run dev
```

You should see:
- "MongoDB connected"
- "Server running on port 5000"

## Troubleshooting

### If MongoDB connection fails:

1. **Check MongoDB is running:**
   ```powershell
   Get-Service -Name MongoDB*
   ```
   If it's not running, start it:
   ```powershell
   Start-Service MongoDB
   ```

2. **Check MongoDB port:**
   - Default port is 27017
   - If you changed it, update MONGODB_URI in .env

3. **Test MongoDB connection:**
   ```powershell
   mongosh
   ```
   Or if you have the old mongo client:
   ```powershell
   mongo
   ```

### Connection String Format

- **Local MongoDB (default):** `mongodb://localhost:27017/courseplatform`
- **With authentication:** `mongodb://username:password@localhost:27017/courseplatform`
- **Custom port:** `mongodb://localhost:YOUR_PORT/courseplatform`

## Next Steps

Once the backend is running:
1. Start the frontend (in another terminal): `cd frontend && npm start`
2. Go to http://localhost:3000
3. Login as admin with: `admin@example.com` / `admin123`

