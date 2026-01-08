# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Express (web server)
- Multer (file upload)
- Body Parser (form data)
- CORS (cross-origin support)
- Nodemon (auto-reload for development)

### 2. Start the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

### 3. Open in Browser

Navigate to: `http://localhost:3000`

## Directory Structure

The server will automatically create:
- `data/` - JSON files for storing crop listings and user data
- `public/uploads/` - Directory for uploaded crop photos

## Features

### For Farmers
1. Click "Sell Crops" on homepage
2. Enter your information (name, phone, location)
3. Select crop type using large icons
4. Enter crop details (name, price, description)
5. Upload photos (up to 5 photos)
6. Mark if your farming is organic/sustainable
7. Submit to list your crop

### For Buyers
1. Click "Buy Crops" on homepage
2. Browse available crops
3. Filter by organic or sustainable
4. Click "Contact Farmer" to see details
5. Call or message farmers directly

## Browser Support

- Chrome/Edge/Firefox/Safari: Tested for standard form and upload flows

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, change the PORT in `server.js`:

```javascript
const PORT = 3001; // or any available port
```

### Photos Not Uploading
- Ensure `public/uploads/` directory exists
- Check file size (max 10MB per photo)
- Only image files (jpg, png, gif, webp) are allowed

## Next Steps

To enhance the application:
1. Add database (MongoDB, PostgreSQL) instead of JSON files
2. Add user authentication
3. Add payment gateway integration
4. Add SMS/WhatsApp notifications
5. Add advanced search and filtering
6. Add farmer profiles and ratings
