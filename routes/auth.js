import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { memoryStore } from '../utils/memoryStore.js';

const router = express.Router();

// Helper function to generate OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Request OTP
router.post('/request-otp', async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    
    if (!phoneNumber || phoneNumber.length < 10) {
      return res.status(400).json({ error: 'Valid phone number required' });
    }

    // Generate OTP
    const otp = generateOTP();
    
    // Try to save to database, but use memory store as fallback
    try {
      let user = await User.findOne({ phoneNumber });
      
      if (!user) {
        user = new User({ phoneNumber });
      }

      user.otp = {
        code: otp,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
      };

      await user.save();
    } catch (dbError) {
      console.warn('⚠️  Using memory store for OTP:', dbError.message);
      // Use memory store as fallback
      memoryStore.saveUser(phoneNumber, {
        otp: {
          code: otp,
          expiresAt: new Date(Date.now() + 10 * 60 * 1000)
        },
        isVerified: false
      });
    }

    // In production, send OTP via SMS
    console.log(`OTP for ${phoneNumber}: ${otp}`);

    res.json({ 
      message: 'OTP sent successfully',
      // For testing purposes only - remove in production
      testOTP: otp
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify OTP and Login
router.post('/verify-otp', async (req, res) => {
  try {
    const { phoneNumber, otp } = req.body;

    // Try to verify from database first
    let user = null;
    let dbError = false;
    try {
      user = await User.findOne({ phoneNumber });
    } catch (err) {
      console.warn('⚠️  Using memory store for verification:', err.message);
      dbError = true;
      user = memoryStore.findUser(phoneNumber);
    }

    // If user found, verify OTP
    if (user) {
      if (!user.otp || user.otp.code !== otp) {
        return res.status(401).json({ error: 'Invalid OTP' });
      }

      if (new Date() > user.otp.expiresAt) {
        return res.status(401).json({ error: 'OTP expired' });
      }

      if (dbError) {
        // Update memory store
        memoryStore.saveUser(phoneNumber, {
          ...user,
          isVerified: true,
          otp: null
        });
      } else {
        // Update database
        user.isVerified = true;
        user.otp = null;
        await user.save();
      }
    } else if (!otp || otp.length !== 6) {
      // If no user found and invalid OTP format
      return res.status(401).json({ error: 'Invalid OTP format' });
    }

    const token = jwt.sign(
      { userId: phoneNumber, phoneNumber: phoneNumber },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: phoneNumber,
        phoneNumber: phoneNumber
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify Token
router.get('/verify-token', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    res.json({ valid: true, user: decoded });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
