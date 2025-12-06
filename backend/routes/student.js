const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { verifyToken } = require('../middleware/auth');

// Test endpoint to verify Enrollment model is loaded
router.get('/test-enrollment', verifyToken, (req, res) => {
    try {
        res.json({ 
            message: 'Enrollment model loaded successfully',
            enrollmentModel: Enrollment ? 'Loaded' : 'Not loaded',
            studentId: req.user.id
        });
    } catch (err) {
        res.status(500).json({ message: 'Error: ' + err.message });
    }
});

// Student can view all courses with enrollment status
router.get('/courses', verifyToken, async (req, res) => {
    try {
        const courses = await Course.find().populate('createdBy', 'name email');
        const enrollments = await Enrollment.find({ student: req.user.id }).select('course');
        const enrolledCourseIds = enrollments.map(e => e.course.toString());
        
        const coursesWithStatus = courses.map(course => ({
            ...course.toObject(),
            isEnrolled: enrolledCourseIds.includes(course._id.toString())
        }));
        
        res.json(coursesWithStatus);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Student can enroll in a course
router.post('/courses/:courseId/enroll', verifyToken, async (req, res) => {
    try {
        const { courseId } = req.params;
        const studentId = req.user.id;
        
        console.log('=== ENROLLMENT REQUEST ===');
        console.log('Course ID:', courseId);
        console.log('Student ID:', studentId);
        console.log('User object:', req.user);
        
        // Validate courseId
        if (!courseId) {
            return res.status(400).json({ message: 'Course ID is required' });
        }
        
        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            console.log('Course not found with ID:', courseId);
            return res.status(404).json({ message: 'Course not found' });
        }
        
        console.log('Course found:', course.title);
        
        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({
            student: studentId,
            course: courseId
        });
        
        if (existingEnrollment) {
            console.log('Already enrolled');
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }
        
        // Create enrollment
        console.log('Creating enrollment...');
        const enrollment = new Enrollment({
            student: studentId,
            course: courseId
        });
        
        await enrollment.save();
        console.log('Enrollment successful!', enrollment._id);
        res.status(201).json({ message: 'Successfully enrolled in course', enrollment });
    } catch (err) {
        console.error('=== ENROLLMENT ERROR ===');
        console.error('Error name:', err.name);
        console.error('Error message:', err.message);
        console.error('Error stack:', err.stack);
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: 'Validation error: ' + err.message });
        }
        res.status(500).json({ message: 'Server error: ' + (err.message || 'Unknown error') });
    }
});

// Student can unenroll from a course
router.delete('/courses/:courseId/enroll', verifyToken, async (req, res) => {
    try {
        const { courseId } = req.params;
        
        const enrollment = await Enrollment.findOneAndDelete({
            student: req.user.id,
            course: courseId
        });
        
        if (!enrollment) {
            return res.status(404).json({ message: 'Enrollment not found' });
        }
        
        res.json({ message: 'Successfully unenrolled from course' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get student's enrolled courses
router.get('/my-courses', verifyToken, async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user.id })
            .populate('course')
            .sort({ enrolledAt: -1 });
        
        const courses = enrollments.map(e => e.course);
        res.json(courses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
