# Fix PowerShell Execution Policy Error

## The Problem
You're seeing: `cannot be loaded because running scripts is disabled on this system`

PowerShell is blocking npm because of security restrictions. This is a common Windows issue.

## Solution Options

### Option 1: Enable Scripts for Current User (Recommended - Easiest)

Run this command in PowerShell (as Administrator):

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then type `Y` and press Enter when prompted.

**How to run PowerShell as Administrator:**
1. Press `Win + X`
2. Select "Windows PowerShell (Admin)" or "Terminal (Admin)"
3. If prompted, click "Yes" to allow changes
4. Run the command above

After this, close and reopen your PowerShell window, then try:
```powershell
npm install
npm start
```

### Option 2: Use Command Prompt Instead (Quick Fix)

Instead of PowerShell, use Command Prompt:

1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to your project:
   ```
   cd "C:\Users\USER\OneDrive\Documents\Desktop\farming"
   ```
4. Run:
   ```
   npm install
   npm start
   ```

**OR** simply double-click `start.bat` - it uses Command Prompt automatically!

### Option 3: Bypass Policy for One Command (Quick Test)

Run this in PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -Command "npm install"
```

But this needs to be done for each command, so Option 1 is better.

## Recommended: Use the Batch File

The easiest solution is to use the `start.bat` file:

1. **Double-click `start.bat`** in your project folder
2. It will automatically use Command Prompt (not PowerShell)
3. No execution policy issues!

## After Fixing

Once you've enabled scripts, you can use PowerShell normally:

```powershell
cd "C:\Users\USER\OneDrive\Documents\Desktop\farming"
npm install
npm start
```

## Still Having Issues?

If you still see errors after changing the execution policy:

1. **Close ALL PowerShell windows**
2. **Open a NEW PowerShell window** (or restart your computer)
3. Try again

Or just use Command Prompt - it works without any policy changes!
