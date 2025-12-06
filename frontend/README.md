# Frontend Setup

## Installation

```bash
npm install
```

## Environment Variables

For production, set the following in Netlify:
- `REACT_APP_API_URL`: Your backend API URL (e.g., `https://your-backend.herokuapp.com`)

For local development, the proxy in `package.json` will handle API requests.

## Running the App

Development:
```bash
npm start
```

Build for production:
```bash
npm run build
```

## Project Structure

- `src/components/` - Reusable components (Navbar, ProtectedRoute)
- `src/pages/` - Page components (Home, AdminDashboard, StudentDashboard, etc.)
- `src/context/` - React Context (AuthContext for authentication)
- `src/config/` - Configuration files (API setup)

## Features

- Admin login/logout
- Student registration/login
- Course management (admin)
- Course viewing (student)
- Protected routes with role-based access
- Responsive design

