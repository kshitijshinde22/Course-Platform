# Quick Git Commands - Copy & Paste

## First Time Setup

```powershell
# 1. Go to your project folder
cd "C:\Users\kshit\Downloads\Nexcore Assignment"

# 2. Initialize Git
git init

# 3. Add all files
git add .

# 4. Commit
git commit -m "Initial commit: MERN Course Platform"

# 5. Add GitHub repository (REPLACE YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

## When GitHub Asks for Credentials

- **Username**: Your GitHub username
- **Password**: Use Personal Access Token (create at https://github.com/settings/tokens)

## Update Code Later

```powershell
git add .
git commit -m "Your update message"
git push
```

## Check Status

```powershell
git status
```

## See What Changed

```powershell
git diff
```

