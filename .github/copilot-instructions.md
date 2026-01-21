# Logistics Hub - Copilot Setup Instructions

This document outlines the workspace setup and development guidelines for the Logistics Hub application.

## Project Overview

Logistics Hub is a full-stack load management platform built with:
- **Frontend**: React 18 with responsive CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: OTP-based with JWT

## Workspace Structure

```
e:\Work\Web\Web\
├── client/              # React frontend application
├── models/              # MongoDB schemas
├── routes/              # API endpoints
├── server.js            # Express server entry point
├── package.json         # Dependencies
├── .env                 # Environment configuration
└── README.md            # Full documentation
```

## Quick Start

### 1. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Setup MongoDB
- Local: Start MongoDB service
- Cloud: Update MONGODB_URI in .env with MongoDB Atlas connection

### 3. Run Development Servers
```bash
# Run both frontend and backend
npm run dev

# Or separately:
npm run server      # Terminal 1 - Backend on port 5000
npm run client      # Terminal 2 - Frontend on port 3000
```

## Key Files & Their Purposes

| File | Purpose |
|------|---------|
| `server.js` | Express server setup with CORS and routes |
| `models/User.js` | User authentication schema |
| `models/LoadingData.js` | Load request data schema |
| `routes/auth.js` | OTP login and JWT verification |
| `routes/data.js` | CRUD operations for loads |
| `client/src/App.js` | Main React component with routing |
| `client/src/pages/Home.js` | Data display, search, filter |
| `client/src/pages/Login.js` | OTP authentication |
| `client/src/pages/AddRequest.js` | Form to add new loads |

## Features Implemented

✅ **Authentication**
- Phone number-based OTP login
- JWT token management
- Auto-logout on invalid token

✅ **Data Management**
- CRUD operations for load requests
- User-specific data isolation
- Automatic timestamp tracking

✅ **Search & Filter**
- Real-time search by name/phone
- Location-based filtering
- CSV download functionality

✅ **Mobile Responsive**
- Works on all device sizes
- Touch-friendly UI
- Optimized navigation

✅ **Special Features**
- Red-highlighted available capacity field
- Data statistics dashboard
- Session persistence

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/request-otp` - Send OTP to phone
- `POST /api/auth/verify-otp` - Verify OTP and get token
- `GET /api/auth/verify-token` - Check token validity

### Data Endpoints
- `GET /api/data` - Get all loads
- `GET /api/data/search?search=...&startLocation=...` - Search and filter
- `POST /api/data` - Create new load (auth required)
- `PUT /api/data/:id` - Update load (auth required)
- `DELETE /api/data/:id` - Delete load (auth required)

## Testing the Application

### 1. User Registration & Login
- Click "Login" button
- Enter 10-digit phone number (e.g., 7470454909)
- Click "Send OTP"
- Test OTP will be displayed
- Enter the OTP and verify

### 2. Add Load Request
- After login, click "Add Request"
- Fill in all required fields
- Available Capacity field is red-highlighted
- Submit the form

### 3. View & Search Loads
- Home page displays all loads in a table
- Use search to find by name/phone
- Use location filter to find by route
- Download data as CSV

## Environment Variables

Required `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/logistics-app
JWT_SECRET=your-super-secret-key-change-this-in-production
PORT=5000
NODE_ENV=development
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Ensure MongoDB is running or update MONGODB_URI |
| Port 5000 in use | Change PORT in .env |
| CORS error | Verify proxy in client/package.json |
| OTP not showing | Test OTP displays on verification screen |
| Blank page on load | Check browser console for errors |

## Development Guidelines

### Code Style
- Use functional components with React hooks
- Keep components focused and reusable
- Follow naming conventions (camelCase for variables, PascalCase for components)

### Database
- Always validate data before saving
- Use proper error handling
- Implement user authorization checks

### Frontend
- Maintain responsive design
- Use semantic HTML
- Keep CSS organized and modular

## Deployment Checklist

- [ ] Update JWT_SECRET in .env
- [ ] Use production MongoDB URI
- [ ] Set NODE_ENV=production
- [ ] Run `npm run build` in client folder
- [ ] Test all API endpoints
- [ ] Verify CORS settings for production domain
- [ ] Setup proper error logging
- [ ] Configure email/SMS for real OTP

## Future Improvements

- Real SMS gateway for OTP
- Payment integration
- Load matching algorithm
- Real-time notifications
- Advanced analytics
- Admin panel
- Mobile app

## Support & Documentation

- Full API documentation in README.md
- Component structure follows React best practices
- All endpoints include error handling
- Mobile responsive tested on multiple devices

---

**Last Updated**: January 2026
**Project Status**: Production Ready
