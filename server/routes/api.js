
const express = require('express');
const router = express.Router();
const multer = require('multer');
const geminiController = require('../controllers/geminiController');

// Set up multer for in-memory file storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Generic endpoint for prompts
router.post('/gemini', geminiController.handleGenericPrompt);

// Endpoint for resume parsing
router.post('/profile/upload-resume', upload.single('resume'), geminiController.parseResume);

module.exports = router;
