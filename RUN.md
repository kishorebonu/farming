# How to Run the Sustainable Farming Marketplace

## Prerequisites

Before running the project, make sure you have:
- **Node.js** installed (version 14 or higher)
- **npm** (comes with Node.js)

To check if you have Node.js installed, open your terminal/command prompt and run:
```bash
node --version
npm --version
```

If you don't have Node.js, download it from: https://nodejs.org/

## Step-by-Step Instructions

### Step 1: Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `cmd`, and press Enter
- **Mac/Linux**: Open Terminal

### Step 2: Navigate to Project Directory

```bash
cd "C:\Users\USER\OneDrive\Documents\Desktop\farming"
```

Or if you're in a different location, navigate to where you saved the project folder.

### Step 3: Install Dependencies

Run this command to install all required packages:

```bash
npm install
```

This will create a `node_modules` folder with all dependencies. It may take a minute or two.

**Expected output:**
```
added 150 packages in 30s
```

### Step 4: Start the Server

Run this command to start the server:

```bash
npm start
```

**Expected output:**
```
🌾 Sustainable Farming Marketplace server running on http://localhost:3000
```

### Step 5: Open in Browser

Once the server is running, open your web browser and go to:

```
http://localhost:3000
```

You should see the homepage with "Welcome to Sustainable Farming Marketplace".

## Alternative: Development Mode

If you want the server to automatically restart when you make code changes, use:

```bash
npm run dev
```

(Note: This requires `nodemon` which should be installed with `npm install`)

## Testing the Application

### As a Farmer (Selling Crops):

1. Click the **"👨‍🌾 Sell Crops"** button
2. Fill in your information:
   - Your Name
   - Phone Number
   - Location/Village
3. Select a crop type (Rice, Wheat, Vegetables, etc.)
4. Enter crop details (name, price, description)
5. Upload photos of your crops
6. Mark if your farming is organic/sustainable
7. Click **"✅ List My Crop for Sale"**

### As a Buyer:

1. Click the **"🛒 Buy Crops"** button
2. Browse available crops
3. Use filters (All, Organic, Sustainable)
4. Click **"📞 Contact Farmer"** to see details

## Troubleshooting

### Port 3000 Already in Use

If you see an error like "Port 3000 is already in use":

**Option 1**: Stop the other application using port 3000

**Option 2**: Change the port in `server.js`:
1. Open `server.js`
2. Find the line: `const PORT = 3000;`
3. Change it to: `const PORT = 3001;` (or any other available port)
4. Restart the server
5. Access at: `http://localhost:3001`

### Module Not Found Errors

If you see errors about missing modules:

```bash
npm install
```

Then try starting again:
```bash
npm start
```

### Permission Errors (Windows)

If you get permission errors on Windows:

1. Run Command Prompt as Administrator
2. Or use PowerShell:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

### Photos Not Uploading

The server automatically creates the `public/uploads` directory when it starts. If photos still don't upload:

1. Make sure the server is running
2. Check file size (should be less than 10MB)
3. Only image files are allowed (jpg, png, gif, webp)

### Voice Features Not Working

Voice input requires:
- **Chrome** or **Edge** browser (Chrome recommended)
- Microphone permissions allowed
- HTTPS (or localhost is allowed)

To enable microphone:
1. Click the lock icon in the browser address bar
2. Allow microphone permissions
3. Refresh the page

## Stopping the Server

To stop the server:
- Press `Ctrl + C` in the terminal/command prompt
- Or close the terminal window

## File Structure After Running

Once you run the application, these folders will be created automatically:

```
farming/
├── node_modules/        # Dependencies (created after npm install)
├── data/               # JSON files for crops and users (created when server starts)
│   ├── crops.json
│   └── users.json
└── public/
    └── uploads/        # Uploaded crop photos (created when server starts)
```

## Quick Reference Commands

```bash
# Install dependencies (first time only)
npm install

# Start the server
npm start

# Start in development mode (auto-reload)
npm run dev

# Check Node.js version
node --version

# Check npm version
npm --version
```

## Need Help?

- Check the browser console (F12) for JavaScript errors
- Check the terminal for server errors
- Make sure all dependencies are installed: `npm install`
- Ensure Node.js is properly installed: `node --version`
