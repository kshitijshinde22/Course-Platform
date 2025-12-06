import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../config/api';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'my-courses'

  useEffect(() => {
    fetchCourses();
    fetchMyCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/api/student/courses');
      setCourses(response.data);
    } catch (err) {
      setError('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyCourses = async () => {
    try {
      const response = await api.get('/api/student/my-courses');
      setMyCourses(response.data);
    } catch (err) {
      console.error('Failed to fetch my courses:', err);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      setError('');
      setSuccess('');
      
      // Validate courseId
      if (!courseId) {
        setError('Invalid course ID');
        return;
      }
      
      console.log('=== FRONTEND: Attempting to enroll ===');
      console.log('Course ID:', courseId);
      console.log('Course ID type:', typeof courseId);
      console.log('Full course object:', courses.find(c => c._id === courseId));
      
      const response = await api.post(`/api/student/courses/${courseId}/enroll`);
      console.log('=== FRONTEND: Enrollment successful ===');
      console.log('Response:', response.data);
      setSuccess('Successfully enrolled in course!');
      // Refresh courses to update enrollment status
      fetchCourses();
      fetchMyCourses();
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('=== FRONTEND: Enrollment error ===');
      console.error('Error object:', err);
      console.error('Error response:', err.response);
      console.error('Error request:', err.request);
      if (err.response) {
        const errorMsg = err.response.data?.message || 'Failed to enroll in course';
        console.error('Error message:', errorMsg);
        setError(errorMsg);
      } else if (err.request) {
        console.error('No response from server');
        setError('Cannot connect to server. Please make sure the backend is running on port 5000.');
      } else {
        console.error('Request setup error:', err.message);
        setError('Failed to enroll in course. Please try again.');
      }
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleUnenroll = async (courseId) => {
    try {
      setError('');
      setSuccess('');
      await api.delete(`/api/student/courses/${courseId}/enroll`);
      setSuccess('Successfully unenrolled from course');
      // Refresh courses
      fetchCourses();
      fetchMyCourses();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to unenroll from course');
      setTimeout(() => setError(''), 5000);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2>Student Dashboard</h2>
          <button onClick={logout} className="btn btn-secondary">
            Logout
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', borderBottom: '2px solid #e0e0e0' }}>
          <button
            onClick={() => setActiveTab('all')}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              borderBottom: activeTab === 'all' ? '3px solid #667eea' : '3px solid transparent',
              color: activeTab === 'all' ? '#667eea' : '#666',
              fontWeight: activeTab === 'all' ? '600' : '400',
              transition: 'all 0.3s ease'
            }}
          >
            All Courses ({courses.length})
          </button>
          <button
            onClick={() => setActiveTab('my-courses')}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              borderBottom: activeTab === 'my-courses' ? '3px solid #667eea' : '3px solid transparent',
              color: activeTab === 'my-courses' ? '#667eea' : '#666',
              fontWeight: activeTab === 'my-courses' ? '600' : '400',
              transition: 'all 0.3s ease'
            }}
          >
            My Courses ({myCourses.length})
          </button>
        </div>

        {/* All Courses Tab */}
        {activeTab === 'all' && (
          <>
            <h3 style={{ marginBottom: '20px' }}>Available Courses</h3>
            {loading ? (
              <div className="empty-state">Loading courses...</div>
            ) : courses.length === 0 ? (
              <div className="empty-state">
                <h2>No courses available</h2>
                <p>Check back later for new courses!</p>
              </div>
            ) : (
              <div className="course-grid">
                {courses.map((course) => (
                  <div key={course._id} className="course-card">
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="course-price">${course.price}</div>
                    {course.isEnrolled ? (
                      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                        <span style={{ 
                          padding: '8px 16px', 
                          background: '#28a745', 
                          color: 'white', 
                          borderRadius: '5px',
                          fontSize: '14px',
                          fontWeight: '600'
                        }}>
                          ✓ Enrolled
                        </span>
                        <button
                          onClick={() => handleUnenroll(course._id)}
                          className="btn btn-danger"
                          style={{ flex: 1 }}
                        >
                          Unenroll
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course._id)}
                        className="btn btn-success"
                        style={{ width: '100%', marginTop: '15px' }}
                      >
                        Enroll Now
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* My Courses Tab */}
        {activeTab === 'my-courses' && (
          <>
            <h3 style={{ marginBottom: '20px' }}>My Enrolled Courses</h3>
            {myCourses.length === 0 ? (
              <div className="empty-state">
                <h2>No enrolled courses</h2>
                <p>Enroll in courses from the "All Courses" tab to see them here!</p>
              </div>
            ) : (
              <div className="course-grid">
                {myCourses.map((course) => (
                  <div key={course._id} className="course-card" style={{ border: '2px solid #28a745', position: 'relative' }}>
                    <div style={{ 
                      position: 'absolute', 
                      top: '10px', 
                      right: '10px',
                      background: '#28a745',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '3px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      ENROLLED
                    </div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="course-price">${course.price}</div>
                    <button
                      onClick={() => handleUnenroll(course._id)}
                      className="btn btn-danger"
                      style={{ width: '100%', marginTop: '15px' }}
                    >
                      Unenroll
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;

