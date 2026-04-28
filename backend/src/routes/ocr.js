import express from 'express';
import multer from 'multer';
import Tesseract from 'tesseract.js';

const router = express.Router();

// Setup Multer for in-memory storage to pass directly to Tesseract
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/scan', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Tesseract.js accepts Buffer directly
    const result = await Tesseract.recognize(
      req.file.buffer,
      'eng',
      { logger: m => console.log(m) }
    );

    res.json({ text: result.data.text });
  } catch (error) {
    console.error('OCR Error:', error);
    res.status(500).json({ message: 'Error processing document via OCR.' });
  }
});

export default router;
