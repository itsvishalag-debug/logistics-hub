import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import dataRoutes from './routes/data.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve frontend
app.use(express.static(path.join(__dirname, 'client/build')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
}); 

const app = express();

/* =======================
   MIDDLEWARE
======================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =======================
   MONGODB CONNECTION
======================= */
const mongoDBUri =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/logistics-app';

mongoose
  .connect(mongoDBUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    retryWrites: true,
    w: 'majority',
  })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => {
    console.warn('⚠️ MongoDB connection failed:', err.message);
    console.log('💡 App running without DB. Some features may be limited.');
  });

/* =======================
   ROUTES
======================= */

// Root route
app.get('/', (req, res) => {
  res.send('🚀 Logistics Hub Backend is Live');
});

// API info route
app.get('/api', (req, res) => {
  res.json({
    message: 'Logistics Hub API',
    endpoints: ['/api/auth', '/api/data', '/api/health'],
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

/* =======================
   ERROR HANDLER (LAST)
======================= */
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    error: 'Something went wrong',
    details: err.message,
  });
});

/* =======================
   START SERVER
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
