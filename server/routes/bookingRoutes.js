const express = require('express');
const {
  createBooking,
  getBookings,
  updateBooking
} = require('../controllers/bookingController');

const router = express.Router();

const { protect } = require('../middleware/auth');

// All booking routes are protected
router.use(protect);

router
  .route('/')
  .get(getBookings)
  .post(createBooking);

router
  .route('/:id')
  .put(updateBooking);

module.exports = router;
