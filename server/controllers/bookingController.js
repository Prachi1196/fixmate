const Booking = require('../models/Booking');
const Technician = require('../models/Technician');

// @desc    Create new booking
// @route   POST /api/v1/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    req.body.user = req.user.id;

    // Check if technician exists if technician id is provided
    if (req.body.technician && req.body.technician !== '') {
      const technician = await Technician.findById(req.body.technician);
      if (!technician) {
        return res.status(404).json({ success: false, message: 'Technician not found' });
      }
    } else {
      // Ensure it's null if empty string or missing
      req.body.technician = null;
    }

    const booking = await Booking.create(req.body);

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get all bookings (User or Technician)
// @route   GET /api/v1/bookings
// @access  Private
exports.getBookings = async (req, res, next) => {
  try {
    let bookings;

    if (req.user.role === 'technician') {
      // Find technician profile to know their services
      const technician = await Technician.findOne({ user: req.user.id });
      
      if (!technician) {
        return res.status(404).json({ success: false, message: 'Technician profile not found' });
      }

      // Technicians see:
      // 1. Jobs specifically assigned to them
      // 2. Unassigned jobs (technician: null) that match their service types
      bookings = await Booking.find({
        $or: [
          { technician: technician._id },
          { 
            technician: null, 
            serviceType: { $in: technician.services },
            status: 'pending'
          }
        ]
      }).populate('user', 'fullName email').sort('-createdAt');
      
    } else {
      // Regular users see only their own bookings
      bookings = await Booking.find({ user: req.user.id })
        .populate('technician')
        .sort('-createdAt');
    }

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/v1/bookings/:id
// @access  Private
exports.updateBooking = async (req, res, next) => {
  try {
    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const technicianProfile = await Technician.findOne({ user: req.user.id });
    
    // If a technician is "Accepting" an unassigned job
    if (req.user.role === 'technician' && !booking.technician && req.body.status === 'confirmed') {
      req.body.technician = technicianProfile._id;
    }

    // Authorization Check
    const isOwner = booking.user.toString() === req.user.id;
    const isAssignedTech = technicianProfile && booking.technician && booking.technician.toString() === technicianProfile._id.toString();
    const isAcceptingOpenJob = req.user.role === 'technician' && !booking.technician;

    if (!isOwner && !isAssignedTech && !isAcceptingOpenJob && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this booking' });
    }

    booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
