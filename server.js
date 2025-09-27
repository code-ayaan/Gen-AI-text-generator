import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import { join } from 'path';
import fs from 'fs';

import { generateText } from './textgen.js';
import { generateImage } from './imagegen.js';
import { analyzeImage } from './imageanlyser.js';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(join(process.cwd(), '.')));

// Multer setup for file uploads
const upload = multer({ dest: 'uploads/' }); // Temporary uploads directory

// Create uploads dir if not exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
}

// API Routes

// Generate Text
app.post('/api/generate-text', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const result = await generateText(prompt);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate Image
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const imageUrl = await generateImage(prompt);
    res.json({ imageUrl });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Analyze Image
app.post('/api/analyze-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file || !req.body.prompt) {
      return res.status(400).json({ error: 'Image file and prompt are required' });
    }
    const { prompt } = req.body;
    const imagePath = req.file.path;
    const result = await analyzeImage(imagePath, prompt);
    
    // Clean up temp file
    fs.unlinkSync(imagePath);
    
    res.json({ result });
  } catch (error) {
    // Clean up if error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
