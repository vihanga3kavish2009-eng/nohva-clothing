import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Database connection check middleware
app.use((req, res, next) => {
  console.log(`[SERVER] ${req.method} ${req.url}`);
  const isApiRoute = req.path.startsWith("/api/");
  const isHealthCheck = req.path === "/api/health";
  
  if (isApiRoute && !isHealthCheck && mongoose.connection.readyState !== 1) {
    console.log(`[SERVER] Database not ready, returning 503 for ${req.url}`);
    return res.status(503).json({ 
      message: "Database connection is not ready.", 
      error: "The server is still connecting to MongoDB or the connection failed. Please check your MONGODB_URI." 
    });
  }
  next();
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.warn("WARNING: MONGODB_URI environment variable is not set. Database operations will fail.");
} else {
  const maskedUri = MONGODB_URI.replace(/:([^@]+)@/, ":****@");
  console.log(`Attempting to connect to MongoDB: ${maskedUri}`);
}

// Disable buffering so we get errors immediately if not connected
mongoose.set('bufferCommands', false);

mongoose.connect(MONGODB_URI || "mongodb://localhost:27017/nohva")
  .then(() => console.log("Connected to MongoDB successfully"))
  .catch((err) => {
    console.error("CRITICAL: MongoDB connection error:", err.message);
    if (err.message.includes("ECONNREFUSED")) {
      console.error("Tip: Check if your MONGODB_URI is correct and your IP is allowlisted in MongoDB Atlas.");
    }
  });

// Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  type: { type: String, required: true },
  size: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
  isNew: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", productSchema);

// API Routes
app.get("/api/products", async (req, res) => {
  console.log("GET /api/products");
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products", error: String(error) });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: "Error creating product" });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

// Catch-all for API routes that don't match
app.all("/api/*", (req, res) => {
  res.status(404).json({ message: `API route not found: ${req.method} ${req.path}` });
});

// Vite middleware for development
async function setupVite() {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite();
