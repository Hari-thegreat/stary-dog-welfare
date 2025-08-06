// server.js

const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv'); // ✅ FIXED: now dotenv is defined

dotenv.config(); // ✅ load .env file

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Schema
const Report = mongoose.model('Report', new mongoose.Schema({
  location: String,
  description: String,
  imageUrl: String,
}, { timestamps: true }));

// Multer setup for file upload
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// POST /api/reports – submit a report
app.post('/api/reports', upload.single('image'), async (req, res) => {
  try {
    console.log('📩 Received report submission');
    console.log('📍 Location:', req.body.location);
    console.log('📝 Description:', req.body.description);
    console.log('🖼️ Image:', req.file);

    const { location, description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const report = new Report({ location, description, imageUrl });
    await report.save();

    console.log('✅ Report saved to MongoDB');
    res.status(201).json({ message: 'Report submitted successfully!' });
  } catch (err) {
    console.error('❌ Failed to save report:', err);
    res.status(500).json({ message: 'Failed to submit report.' });
  }
});

// GET /api/reports – get all reports
app.get('/api/reports', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    console.error('❌ Failed to fetch reports:', err);
    res.status(500).json({ message: '❌ Error retrieving reports' });
  }
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
