const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Ensure directories exist
const uploadsDir = path.join(__dirname, 'public', 'uploads');
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'crop-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Data file paths
const cropsFile = path.join(dataDir, 'crops.json');
const usersFile = path.join(dataDir, 'users.json');

// Initialize data files if they don't exist
if (!fs.existsSync(cropsFile)) {
  fs.writeFileSync(cropsFile, JSON.stringify([], null, 2));
}
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
}

// Helper functions to read/write JSON
function readCrops() {
  try {
    const data = fs.readFileSync(cropsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeCrops(crops) {
  fs.writeFileSync(cropsFile, JSON.stringify(crops, null, 2));
}

function readUsers() {
  try {
    const data = fs.readFileSync(usersFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Routes

// Homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get all crops
app.get('/api/crops', (req, res) => {
  const crops = readCrops();
  res.json(crops);
});

// Get crop by ID
app.get('/api/crops/:id', (req, res) => {
  const crops = readCrops();
  const crop = crops.find(c => c.id === req.params.id);
  if (crop) {
    res.json(crop);
  } else {
    res.status(404).json({ error: 'Crop not found' });
  }
});

// Add new crop listing
app.post('/api/crops', upload.array('photos', 5), (req, res) => {
  try {
    const crops = readCrops();
    const { name, price, description, farmerName, phone, location, isOrganic, isSustainable, cropType } = req.body;
    
    const photoPaths = req.files ? req.files.map(file => '/uploads/' + file.filename) : [];
    
    const newCrop = {
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      description: description || '',
      farmerName,
      phone,
      location,
      isOrganic: isOrganic === 'true' || isOrganic === true,
      isSustainable: isSustainable === 'true' || isSustainable === true,
      cropType: cropType || 'other',
      photos: photoPaths,
      createdAt: new Date().toISOString(),
      status: 'available'
    };
    
    crops.push(newCrop);
    writeCrops(crops);
    
    res.json({ success: true, crop: newCrop });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete crop listing
app.delete('/api/crops/:id', (req, res) => {
  const crops = readCrops();
  const index = crops.findIndex(c => c.id === req.params.id);
  
  if (index !== -1) {
    // Delete associated photos
    const crop = crops[index];
    crop.photos.forEach(photoPath => {
      const photoFile = path.join(__dirname, 'public', photoPath);
      if (fs.existsSync(photoFile)) {
        fs.unlinkSync(photoFile);
      }
    });
    
    crops.splice(index, 1);
    writeCrops(crops);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Crop not found' });
  }
});

// Update crop status (e.g., mark as sold)
app.patch('/api/crops/:id', (req, res) => {
  const crops = readCrops();
  const crop = crops.find(c => c.id === req.params.id);
  
  if (crop) {
    if (req.body.status) crop.status = req.body.status;
    writeCrops(crops);
    res.json({ success: true, crop });
  } else {
    res.status(404).json({ error: 'Crop not found' });
  }
});

// Register user (farmer)
app.post('/api/users', (req, res) => {
  try {
    const users = readUsers();
    const { name, phone, location, bankAccount } = req.body;
    
    const newUser = {
      id: Date.now().toString(),
      name,
      phone,
      location,
      bankAccount,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    writeUsers(users);
    
    res.json({ success: true, user: newUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🌾 Sustainable Farming Marketplace server running on http://localhost:${PORT}`);
});
