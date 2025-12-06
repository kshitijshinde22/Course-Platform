# Backend Setup

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_jwt_secret_key_here_minimum_32_characters
FRONTEND_URL=https://your-netlify-site.netlify.app
NODE_ENV=development
```

## Installation

```bash
npm install
```

## Running the Server

Development (with auto-reload):
```bash
npm run dev
```

Production:
```bash
npm start
```

## Creating Admin User

After setting up MongoDB, create an admin user:

```bash
npm run create-admin
```

This will create an admin with:
- Email: admin@example.com
- Password: admin123

**Important**: Change the password after first login!

## API Endpoints

### Authentication
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/admin/logout` - Admin logout
- `POST /api/auth/student/register` - Student registration
- `POST /api/auth/student/login` - Student login

### Admin Routes (Protected - requires JWT token)
- `GET /api/admin/courses` - Get all courses
- `POST /api/admin/courses` - Create a new course
- `PUT /api/admin/courses/:id` - Update a course
- `DELETE /api/admin/courses/:id` - Delete a course

### Student Routes (Protected - requires JWT token)
- `GET /api/student/courses` - Get all courses

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

