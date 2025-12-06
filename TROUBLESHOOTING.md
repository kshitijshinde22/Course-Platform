# Troubleshooting Guide

## "Server error" when registering/logging in

### Step 1: Check Backend is Running

**In your backend terminal, you should see:**
```
Server running on port 5000
MongoDB connected
```

**If you see "MongoDB connection error":**

1. **Check MongoDB service is running:**
   ```powershell
   Get-Service -Name MongoDB*
   ```
   
   If not running, start it:
   ```powershell
   Start-Service MongoDB
   ```

2. **Verify .env file exists in backend folder:**
   ```powershell
   cd backend
   Get-Content .env
   ```
   
   Should show:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/courseplatform
   JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_change_this_in_production
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=development
   ```

3. **Test MongoDB connection manually:**
   ```powershell
   mongosh
   ```
   Or if you have the old client:
   ```powershell
   mongo
   ```
   
   If this works, MongoDB is running correctly.

### Step 2: Check Frontend Can Reach Backend

1. **Open browser console (F12)**
2. **Try registering again**
3. **Check the console for errors:**
   - If you see "Network Error" or "ERR_CONNECTION_REFUSED" → Backend is not running
   - If you see CORS error → Backend CORS configuration issue
   - If you see 500 error → Backend is running but has an error

### Step 3: Common Issues

#### Issue: "Cannot connect to server"
**Solution:** Start the backend server:
```powershell
cd backend
npm start
```

#### Issue: "MongoDB connection error"
**Solution:** 
1. Make sure MongoDB service is running
2. Check .env file has correct MONGODB_URI
3. Try restarting MongoDB service:
   ```powershell
   Restart-Service MongoDB
   ```

#### Issue: "Email already in use"
**Solution:** This is normal - the email is already registered. Try logging in instead or use a different email.

#### Issue: CORS errors
**Solution:** Make sure backend/index.js has CORS configured correctly. The current setup should work for localhost:3000.

### Step 4: Test Backend Directly

Test if backend is responding:

```powershell
# In a new PowerShell window
Invoke-WebRequest -Uri "http://localhost:5000/api/auth/student/register" -Method POST -ContentType "application/json" -Body '{"name":"Test","email":"test@test.com","password":"test123"}'
```

If this works, backend is fine. If not, check backend terminal for errors.

### Step 5: Check Browser Console

1. Open browser (F12)
2. Go to Console tab
3. Try registering
4. Look for error messages
5. Share the exact error message

### Quick Fix Checklist

- [ ] Backend server is running (port 5000)
- [ ] MongoDB service is running
- [ ] .env file exists in backend folder
- [ ] MONGODB_URI in .env is correct
- [ ] Frontend is running (port 3000)
- [ ] No firewall blocking ports 3000/5000
- [ ] Browser console shows specific error

### Still Not Working?

1. **Check backend terminal for errors** - Share the error message
2. **Check browser console (F12)** - Share the error message
3. **Verify both servers are running:**
   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000

