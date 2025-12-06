const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Helper to generate JWT
function generateToken(user) {
    return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// Admin login
router.post('/admin/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        
        const admin = await User.findOne({ email, role: 'admin' });
        if (!admin) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        const isMatch = await admin.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        const token = generateToken(admin);
        res.json({ token, user: { id: admin._id, name: admin.name, email: admin.email, role: admin.role } });
    } catch (err) {
        console.error('Admin login error:', err);
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// Admin logout (client can simply discard token; optional endpoint for blacklist)
router.post('/admin/logout', (req, res) => {
    // In stateless JWT, logout is handled on client side.
    res.json({ message: 'Logged out' });
});

// Student registration
router.post('/student/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }
        
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: 'Email already in use' });
        
        const student = new User({ name, email, password, role: 'student' });
        await student.save();
        const token = generateToken(student);
        res.status(201).json({ token, user: { id: student._id, name: student.name, email: student.email, role: student.role } });
    } catch (err) {
        console.error('Registration error:', err);
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message });
        }
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Email already in use' });
        }
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// Student login
router.post('/student/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const student = await User.findOne({ email, role: 'student' });
        if (!student) return res.status(401).json({ message: 'Invalid credentials' });
        const isMatch = await student.comparePassword(password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
        const token = generateToken(student);
        res.json({ token, user: { id: student._id, name: student.name, email: student.email, role: student.role } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
