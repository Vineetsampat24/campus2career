import express from 'express';
import { dbStore } from '../data/store.js';
import { protect, signToken } from '../middleware/authMiddleware.js';
import { isMongoConnected } from '../config/db.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, targetRole } = req.body;

    if (!name || !name.trim() || name.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'Please enter your full name (at least 2 characters).' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (!password || password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters.' });
    }

    const existing = await dbStore.findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const user = await dbStore.createUser({ name, email, password, targetRole });

    res.status(201).json({
      success: true,
      message: 'Account created successfully. Please sign in.',
      user,
      storage: isMongoConnected() ? 'mongodb' : 'local-fallback',
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Registration failed. Please try again.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const userDoc = await dbStore.findUserByEmail(email, true);
    if (!userDoc) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await dbStore.verifyPassword(userDoc, password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const safeUser = await dbStore.findUserById(userDoc._id || userDoc.id);
    const token = signToken(safeUser._id || safeUser.id);

    res.json({
      success: true,
      token,
      user: safeUser,
      storage: isMongoConnected() ? 'mongodb' : 'local-fallback',
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Sign in failed. Please try again.' });
  }
});

// POST /api/auth/demo - Instant demo workspace login
router.post('/demo', async (req, res) => {
  try {
    const demoEmail = 'alex.rivera@promptforge.ai';
    let user = await dbStore.findUserByEmail(demoEmail);

    if (!user) {
      user = await dbStore.createUser({
        name: 'Alex Rivera',
        email: demoEmail,
        password: 'demopassword123',
        targetRole: 'Full Stack MERN Developer',
      });
    }

    const token = signToken(user._id || user.id);
    res.json({
      success: true,
      token,
      user,
      storage: isMongoConnected() ? 'mongodb' : 'local-fallback',
    });
  } catch (error) {
    console.error('Demo auth error:', error);
    res.status(500).json({ success: false, message: 'Could not start demo session.' });
  }
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
    storage: isMongoConnected() ? 'mongodb' : 'local-fallback',
  });
});

export default router;
