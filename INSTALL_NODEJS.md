# Installing Node.js

Node.js is required to run this project. Follow these steps to install it on Windows.

## Method 1: Official Installer (Recommended)

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (recommended)
   - Choose the Windows Installer (.msi) for your system (64-bit or 32-bit)

2. **Run the Installer:**
   - Double-click the downloaded `.msi` file
   - Follow the installation wizard
   - **Important**: Make sure to check "Add to PATH" option (usually checked by default)
   - Click "Next" through all steps
   - Click "Install" (you may need administrator privileges)
   - Wait for installation to complete

3. **Verify Installation:**
   - Close and reopen your PowerShell/Command Prompt
   - Run these commands to verify:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., `v18.17.0` and `9.6.7`)

## Method 2: Using Chocolatey (If you have it)

If you have Chocolatey package manager installed:

```powershell
choco install nodejs
```

## Method 3: Using Winget (Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

## After Installation

1. **Close and reopen your terminal** (PowerShell/Command Prompt)
   - This is important so the PATH changes take effect

2. **Verify installation:**
   ```powershell
   node --version
   npm --version
   ```

3. **If you still get errors:**
   - Restart your computer
   - Or manually add Node.js to PATH:
     - Search for "Environment Variables" in Windows
     - Edit "Path" variable
     - Add: `C:\Program Files\nodejs\`

## Next Steps

Once Node.js is installed, you can proceed with the project setup:

```powershell
cd backend
npm install
```

## Troubleshooting

### "npm is not recognized" after installation
- Close and reopen your terminal
- Restart your computer if needed
- Verify Node.js is in PATH: `$env:Path` (PowerShell)

### Installation fails
- Run installer as Administrator
- Check if you have enough disk space
- Disable antivirus temporarily during installation

### Wrong version installed
- Uninstall current version from Control Panel
- Download the correct version from nodejs.org
- Reinstall

## Need Help?

- Node.js Official Docs: https://nodejs.org/en/docs/
- Node.js Downloads: https://nodejs.org/en/download/

