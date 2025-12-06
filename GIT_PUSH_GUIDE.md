# How to Push Your Code to GitHub

Follow these steps to push your MERN Course Platform to GitHub.

## Step 1: Install Git (if not installed)

1. Download Git: https://git-scm.com/download/win
2. Install it (use default settings)
3. Verify installation:
   ```powershell
   git --version
   ```

## Step 2: Create GitHub Account

1. Go to https://github.com
2. Sign up for a FREE account
3. Verify your email

## Step 3: Create a New Repository on GitHub

1. Login to GitHub
2. Click the **"+"** icon (top right) → **"New repository"**
3. Repository name: `mern-course-platform` (or any name you like)
4. Description: "MERN Stack Course Selling Platform"
5. Choose: **Public** (or Private if you prefer)
6. **DO NOT** check "Initialize with README"
7. Click **"Create repository"**

## Step 4: Initialize Git in Your Project

Open PowerShell in your project folder:

```powershell
# Navigate to your project root
cd "C:\Users\kshit\Downloads\Nexcore Assignment"

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: MERN Course Platform"
```

## Step 5: Connect to GitHub and Push

```powershell
# Add GitHub repository as remote
# Replace YOUR_USERNAME and YOUR_REPO_NAME with your actual values
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
If your GitHub username is `kshitij` and repo name is `mern-course-platform`:
```powershell
git remote add origin https://github.com/kshitij/mern-course-platform.git
git branch -M main
git push -u origin main
```

## Step 6: Enter GitHub Credentials

When you push, GitHub will ask for:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)

### Create Personal Access Token:

1. GitHub → Click your profile (top right) → **Settings**
2. Left sidebar → **Developer settings**
3. **Personal access tokens** → **Tokens (classic)**
4. Click **"Generate new token (classic)"**
5. Note: Give it a name like "Course Platform"
6. Select scopes: Check **"repo"** (all repo permissions)
7. Click **"Generate token"**
8. **COPY THE TOKEN** (you won't see it again!)
9. Use this token as your password when pushing

## Complete Commands (Copy-Paste Ready)

```powershell
# 1. Navigate to project
cd "C:\Users\kshit\Downloads\Nexcore Assignment"

# 2. Initialize git
git init

# 3. Add all files
git add .

# 4. Commit
git commit -m "Initial commit: MERN Course Platform"

# 5. Add remote (REPLACE WITH YOUR REPO URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

## Troubleshooting

### Error: "fatal: remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Error: "Authentication failed"
- Make sure you're using Personal Access Token, not password
- Create a new token if needed

### Error: "Permission denied"
- Check your GitHub username is correct
- Make sure the repository exists on GitHub

### Error: "Failed to push some refs"
```powershell
# Pull first, then push
git pull origin main --allow-unrelated-histories
git push -u origin main
```

## Future Updates

After making changes, push updates:

```powershell
git add .
git commit -m "Description of changes"
git push
```

## Verify Your Code is on GitHub

1. Go to your GitHub repository
2. You should see all your files:
   - `backend/` folder
   - `frontend/` folder
   - `README.md`
   - etc.

## Next Steps After Pushing

Once your code is on GitHub:
1. ✅ Deploy backend to Railway/Render (connect to GitHub)
2. ✅ Deploy frontend to Netlify (connect to GitHub)
3. ✅ Your code is now backed up and accessible!

---

**Quick Reference:**
- **GitHub**: https://github.com
- **Git Download**: https://git-scm.com/download/win
- **Personal Access Tokens**: https://github.com/settings/tokens

