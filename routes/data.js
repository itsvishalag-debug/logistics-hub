import express from 'express';
import LoadingData from '../models/LoadingData.js';
import jwt from 'jsonwebtoken';
import { memoryStore } from '../utils/memoryStore.js';

const router = express.Router();

// Middleware to verify token
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Get all loading data
router.get('/', async (req, res) => {
  try {
    const data = await LoadingData.find({ isPrivate: { $ne: true } }).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    console.warn('⚠️  Using memory store for get all:', error.message);
    // Return data from memory store (not private ones)
    const allLoads = memoryStore.getAllLoads();
    const publicLoads = allLoads.filter(load => !load.isPrivate);
    res.json(publicLoads);
  }
});

// Search and filter data
router.get('/search', async (req, res) => {
  try {
    const { search, startLocation, endLocation } = req.query;
    
    let filter = {};
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phoneNumber: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (startLocation) {
      filter.startLocation = { $regex: startLocation, $options: 'i' };
    }
    
    if (endLocation) {
      filter.endLocation = { $regex: endLocation, $options: 'i' };
    }

    const data = await LoadingData.find(filter).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    console.warn('⚠️  Using memory store for search:', error.message);
    // Return search results from memory store
    const query = { search: req.query.search, startLocation: req.query.startLocation, endLocation: req.query.endLocation };
    res.json(memoryStore.searchLoads(query));
  }
});

// Add new loading data (requires authentication)
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      name,
      phoneNumber,
      startLocation,
      endLocation,
      startDate,
      endDate,
      totalLoadCapacityKg,
      availableLoadCapacityKg
    } = req.body;

    // Validation
    if (!name || !phoneNumber || !startLocation || !endLocation || 
        !startDate || !endDate || !totalLoadCapacityKg || availableLoadCapacityKg === undefined) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const loadDataObject = {
      name,
      phoneNumber,
      startLocation,
      endLocation,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalLoadCapacityKg: Number(totalLoadCapacityKg),
      availableLoadCapacityKg: Number(availableLoadCapacityKg),
      userId: req.userId
    };

    let savedData = null;

    try {
      const loadingData = new LoadingData(loadDataObject);
      savedData = await loadingData.save();
      res.status(201).json(savedData);
    } catch (dbError) {
      console.warn('⚠️  Using memory store for add:', dbError.message);
      // Use memory store as fallback
      savedData = memoryStore.addLoad(loadDataObject);
      res.status(201).json(savedData);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update loading data (requires authentication)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const loadingData = await LoadingData.findById(id);

    if (!loadingData) {
      return res.status(404).json({ error: 'Data not found' });
    }

    // Check if user owns this data
    if (loadingData.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updates = req.body;
    Object.assign(loadingData, updates);
    loadingData.updatedAt = new Date();

    await loadingData.save();
    res.json(loadingData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete loading data (requires authentication)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const loadingData = await LoadingData.findById(id);

    if (!loadingData) {
      return res.status(404).json({ error: 'Data not found' });
    }

    // Check if user owns this data
    if (loadingData.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await LoadingData.deleteOne({ _id: id });
    res.json({ message: 'Data deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
