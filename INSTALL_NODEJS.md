# How to Install Node.js on Windows

## The Problem
You're seeing: `npm : The term 'npm' is not recognized`

This means Node.js (which includes npm) is not installed on your computer.

## Solution: Install Node.js

### Method 1: Direct Download (Recommended)

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Click the green "LTS" button (recommended version)
   - This will download a `.msi` installer file

2. **Run the Installer:**
   - Double-click the downloaded file (e.g., `node-v20.x.x-x64.msi`)
   - Click "Next" through the installation wizard
   - Accept the license agreement
   - **Important:** Leave all default options checked, especially:
     - ✅ Install Node.js runtime
     - ✅ Add to PATH (this is very important!)
     - ✅ Install npm package manager
   - Click "Install"
   - Wait for installation to complete (1-2 minutes)

3. **Restart Your Computer:**
   - **Important:** Restart your computer after installation
   - This ensures Node.js is properly added to your system PATH

4. **Verify Installation:**
   - Open a NEW PowerShell window (close the old one and open a new one)
   - Type: `node --version` and press Enter
   - You should see something like: `v20.11.0`
   - Type: `npm --version` and press Enter
   - You should see something like: `10.2.4`

5. **Now You Can Run the Project:**
   ```powershell
   cd "C:\Users\USER\OneDrive\Documents\Desktop\farming"
   npm install
   npm start
   ```

### Method 2: Using Windows Package Manager (winget)

If you have Windows 10/11 with winget:

```powershell
winget install OpenJS.NodeJS.LTS
```

Then restart your computer and PowerShell.

### Method 3: Using Chocolatey (if installed)

If you have Chocolatey package manager:

```powershell
choco install nodejs-lts
```

Then restart your computer and PowerShell.

## After Installation Checklist

✅ Restart your computer (very important!)
✅ Open a NEW PowerShell window
✅ Verify Node.js: `node --version`
✅ Verify npm: `npm --version`
✅ Navigate to project: `cd "C:\Users\USER\OneDrive\Documents\Desktop\farming"`
✅ Install dependencies: `npm install`
✅ Start server: `npm start`

## Still Having Issues?

### Issue: Node.js installed but still not recognized

**Solution:** Restart your computer and open a NEW PowerShell window.

### Issue: Command works in Command Prompt but not PowerShell

**Solution:** Add Node.js to PATH manually:
1. Find where Node.js is installed (usually `C:\Program Files\nodejs\`)
2. Open System Properties → Environment Variables
3. Edit "Path" in User variables
4. Add: `C:\Program Files\nodejs\`
5. Restart PowerShell

### Issue: "Permission denied" errors

**Solution:** Run PowerShell as Administrator:
1. Right-click PowerShell icon
2. Select "Run as Administrator"
3. Try again

## Quick Test

After installing Node.js, open a NEW PowerShell and run:

```powershell
node --version
npm --version
```

Both should show version numbers. If they do, you're ready to go!

Then navigate to your project and run:
```powershell
cd "C:\Users\USER\OneDrive\Documents\Desktop\farming"
npm install
```
