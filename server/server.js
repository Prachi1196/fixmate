const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Initialize app
const app = express();

// Route files
const auth = require('./routes/authRoutes');
const technicians = require('./routes/technicianRoutes');
const bookings = require('./routes/bookingRoutes');

// Middleware
app.use(express.json());
app.use(cors());

// Mount routers
app.use('/api/v1/auth', auth);
app.use('/api/v1/technicians', technicians);
app.use('/api/v1/bookings', bookings);

// Basic Route
app.get('/', (req, res) => {
  res.json({ message: 'FixMate API is running...' });
});

// Connect to MongoDB with error handling
mongoose.connect(process.env.MONGODB_URI)
  .then(conn => console.log(`MongoDB Connected: ${conn.connection.host}`))
  .catch(err => {
    console.error('CRITICAL: MongoDB Connection Failed!');
    console.error(err.message);
    console.log('Server is still running, but database operations will fail.');
  });

// Port configuration
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Do not exit the process - let it keep running
});
