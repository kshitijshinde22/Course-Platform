const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { verifyToken, requireAdmin } = require('../middleware/auth');

// Apply middleware to all admin routes
router.use(verifyToken, requireAdmin);

// Get all courses (admin can view all)
router.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find().populate('createdBy', 'name email');
        res.json(courses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create a new course
router.post('/courses', async (req, res) => {
    const { title, description, price } = req.body;
    try {
        const course = new Course({
            title,
            description,
            price,
            createdBy: req.user.id
        });
        await course.save();
        res.status(201).json(course);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update a course (admin only)
router.put('/courses/:id', async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    try {
        const course = await Course.findOneAndUpdate({ _id: id, createdBy: req.user.id }, updates, { new: true });
        if (!course) return res.status(404).json({ message: 'Course not found or not owned by admin' });
        res.json(course);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete a course
router.delete('/courses/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await Course.findOneAndDelete({ _id: id, createdBy: req.user.id });
        if (!result) return res.status(404).json({ message: 'Course not found or not owned by admin' });
        res.json({ message: 'Course deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
