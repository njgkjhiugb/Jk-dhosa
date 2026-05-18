import express from "express";
import path from "path";
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from "vite";
import multer from "multer";
import fs from "fs";
import sharp from "sharp";
import { google } from "googleapis";

async function startServer() {
  const app = express();
  const PORT = 3000;

  console.log("Starting server setup...");

  // Ensure uploads directory exists at root
  const uploadDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Multer config
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    }
  });

  const upload = multer({ 
    storage,
    limits: {
      fileSize: 50 * 1024 * 1024 // 50MB limit
    }
  });

  async function optimizeImage(filePath: string) {
    const ext = path.extname(filePath);
    const base = filePath.replace(ext, '');
    
    const sizes = [
      { name: 'thumb', width: 200 },
      { name: 'medium', width: 800 },
      { name: 'large', width: 1600 }
    ];

    const results: Record<string, string> = {};

    for (const size of sizes) {
      const outputName = `${path.basename(base)}_${size.name}${ext}`;
      const outputPath = path.join(uploadDir, outputName);
      
      await sharp(filePath)
        .resize(size.width, null, { withoutEnlargement: true })
        .toFile(outputPath);
      
      results[size.name] = `/uploads/${outputName}`;
    }

    return results;
  }

  // API Routes
  app.post("/api/upload", upload.single('file'), async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const type = req.file.mimetype.startsWith('video/') ? 'video' : 'image';
    let resolutions = {};

    if (type === 'image') {
      try {
        resolutions = await optimizeImage(req.file.path);
      } catch (err) {
        console.error('Image optimization error:', err);
      }
    }

    // Google Drive logic (optional, keep it if present)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      // ... drive logic if needed ...
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    res.json({ 
      url: fileUrl,
      type,
      resolutions
    });
  });

  // Serve uploads
  app.use('/uploads', express.static(uploadDir));

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("CRITICAL ERROR: Failed to start server:", err);
  process.exit(1);
});
