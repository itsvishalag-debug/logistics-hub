# 🚚 Logistics Hub - Load Management Platform

A modern, full-stack web application for managing logistics and transportation load requests. Built with React, Node.js, Express, and MongoDB.

## Features

✅ **User Authentication**
- OTP-based login system using phone numbers
- Secure JWT token-based authentication
- Session management

✅ **Load Management**
- Add, view, update, and delete load requests
- Track total and available load capacity
- Manage multiple loads simultaneously
- User-specific data isolation

✅ **Data Display & Search**
- Display all loads in an interactive data sheet/table
- Search by name or phone number
- Filter by location (start/end)
- Sort and view load details
- Download data as CSV

✅ **Mobile-Friendly UI**
- Fully responsive design
- Works seamlessly on desktop, tablet, and mobile
- Touch-friendly interface
- Optimized performance

✅ **Form Features**
- Red-highlighted available capacity field for easy identification
- Real-time form validation
- Date and time selection
- Capacity management (total vs available)

## Tech Stack

**Frontend:**
- React 18.2
- React Router v6
- CSS3 (Mobile-responsive)
- Axios for API calls

**Backend:**
- Node.js with Express.js
- MongoDB for database
- JWT for authentication
- Mongoose for ODM

## Project Structure

```
logistics-app/
├── client/                          # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js             # Main data display page
│   │   │   ├── Home.css
│   │   │   ├── Login.js            # OTP login page
│   │   │   ├── Login.css
│   │   │   ├── AddRequest.js       # Add load form
│   │   │   └── AddRequest.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── models/
│   ├── User.js                     # User schema
│   └── LoadingData.js              # Load data schema
├── routes/
│   ├── auth.js                     # Authentication endpoints
│   └── data.js                     # Data CRUD endpoints
├── server.js                       # Express server setup
├── package.json
├── .env                            # Environment variables
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas connection)
- npm or yarn

### Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/logistics-app
   JWT_SECRET=your-super-secret-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

3. **Start MongoDB:**
   ```bash
   # If using local MongoDB
   mongod
   ```

4. **Start the backend server:**
   ```bash
   npm run server
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd client
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

### Run Both Frontend & Backend Together

From the root directory:
```bash
npm run dev
```

This uses `concurrently` to run both servers simultaneously.

## Usage

### 1. **Login**
- Navigate to `/login`
- Enter your 10-digit phone number
- Click "Send OTP"
- You'll see a test OTP displayed on the screen
- Enter the OTP and click "Verify"

### 2. **View Loads (Home)**
- After login, you'll see all available loads
- Use the search box to find loads by name or phone
- Use the location filter to find loads by route
- Click "Refresh" to reload data
- Download data as CSV

### 3. **Add New Load Request**
- Click "Add Request" button in the header
- Fill in all the required fields:
  - Name
  - Phone Number
  - Start Location
  - End Location
  - Start Date & Time
  - End Date & Time
  - Total Load Capacity (KG)
  - Available Load Capacity (KG) - **shown in red**
- Click "Add Load Request" to submit
- You'll be redirected to home page after successful submission

### 4. **Logout**
- Click the "Logout" button in the header
- You'll be logged out and redirected to login page

## API Endpoints

### Authentication
- `POST /api/auth/request-otp` - Request OTP for login
- `POST /api/auth/verify-otp` - Verify OTP and get JWT token
- `GET /api/auth/verify-token` - Verify JWT token

### Data Management
- `GET /api/data` - Get all loads
- `GET /api/data/search` - Search and filter loads
  - Query params: `search`, `startLocation`, `endLocation`
- `POST /api/data` - Create new load (requires authentication)
- `PUT /api/data/:id` - Update load (requires authentication)
- `DELETE /api/data/:id` - Delete load (requires authentication)

## Key Features Breakdown

### 1. OTP Authentication
- Secure phone-based login
- 10-minute OTP expiration
- JWT token for session management
- Automatic token verification on app load

### 2. Data Sheet
- Responsive table display
- Shows all load details at a glance
- Color-coded status indicators
- Mobile-optimized column hiding

### 3. Red-Highlighted Available Capacity
- Available Load Capacity field is displayed with red styling
- Helps distinguish between total and available capacity
- Easy identification in the add request form

### 4. Search & Filter
- Real-time search by name or phone number
- Location-based filtering
- Instant results without page reload
- Statistics display (total loads, total capacity)

### 5. Mobile Responsiveness
- Fully responsive design
- Touch-friendly buttons and inputs
- Optimized table display on mobile
- Responsive navigation

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Features

- OTP-based authentication
- JWT token validation
- Secure password handling with bcryptjs
- CORS protection
- User data isolation (each user only sees their own data)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/logistics-app |
| JWT_SECRET | Secret key for JWT signing | your-secret-key |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or provide valid Atlas URI
- Check MONGODB_URI in .env file

### Port Already in Use
- Change PORT in .env to another port (e.g., 5001)
- Or kill the process using the port

### CORS Errors
- Ensure backend is running on correct port
- Check proxy setting in client/package.json

### OTP Not Showing
- Test OTP is displayed on verification screen in development
- In production, OTP will be sent via SMS

## Performance Optimizations

- Lazy loading of components
- Optimized re-renders with React hooks
- Efficient database queries with MongoDB indexing
- CSS minification in production build
- Responsive images and assets

## Future Enhancements

- [ ] SMS gateway integration for real OTP
- [ ] Payment integration
- [ ] Load matching algorithm
- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Admin panel
- [ ] Load history and tracking
- [ ] Rating and review system
- [ ] Mobile app (React Native)

## License

MIT License - Feel free to use this project for learning and commercial purposes.

## Support

For issues or questions, please create an issue in the repository or contact support.

---

**Made with ❤️ for better logistics management**
