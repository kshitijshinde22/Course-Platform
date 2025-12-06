# Fix Enrollment Issue - Step by Step

## Critical Steps to Fix

### 1. **RESTART BACKEND SERVER** (Most Important!)

The Enrollment model was just added. The backend MUST be restarted:

1. In your backend terminal, press `Ctrl+C` to stop the server
2. Run: `npm start`
3. Verify you see: "MongoDB connected" and "Server running on port 5000"

### 2. Check Backend Terminal

When you click "Enroll Now", you should see in the backend terminal:
```
=== ENROLLMENT REQUEST ===
Course ID: ...
Student ID: ...
```

If you DON'T see this, the request isn't reaching the backend.

### 3. Check Browser Console (F12)

Open browser console (F12) and look for:
- "Attempting to enroll in course: ..."
- Any error messages

### 4. Verify Enrollment Model

Test if the Enrollment model is loaded:
- Open browser console
- Go to: http://localhost:3000/student/dashboard
- In console, check Network tab when clicking "Enroll Now"
- Or test: http://localhost:5000/api/student/test-enrollment (with auth token)

### 5. Common Issues

**Issue: "Cannot connect to server"**
- Backend is not running
- Solution: Start backend with `npm start`

**Issue: "Server error"**
- Check backend terminal for error messages
- MongoDB might not be connected
- Solution: Restart backend and verify "MongoDB connected"

**Issue: "Course not found"**
- Course ID might be wrong
- Check backend terminal logs

**Issue: "Already enrolled"**
- You're already enrolled (this is actually success!)

### 6. Manual Test

Test the endpoint directly:

```powershell
# First, get your auth token from browser localStorage
# Then test:
$token = "YOUR_TOKEN_HERE"
$courseId = "COURSE_ID_HERE"
Invoke-WebRequest -Uri "http://localhost:5000/api/student/courses/$courseId/enroll" -Method POST -Headers @{Authorization="Bearer $token"} -ContentType "application/json"
```

## What to Check Now

1. ✅ Backend server restarted?
2. ✅ See "MongoDB connected" in backend terminal?
3. ✅ See enrollment logs in backend terminal when clicking "Enroll Now"?
4. ✅ What error message appears in browser console (F12)?

Share the backend terminal output when you click "Enroll Now"!

