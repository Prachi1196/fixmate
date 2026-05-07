const Technician = require('../models/Technician');
const User = require('../models/User');

// @desc    Get all technicians
// @route   GET /api/v1/technicians
// @access  Public
exports.getTechnicians = async (req, res, next) => {
  try {
    const technicians = await Technician.find({ isActive: true });

    res.status(200).json({
      success: true,
      count: technicians.length,
      data: technicians
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get single technician
// @route   GET /api/v1/technicians/:id
// @access  Public
exports.getTechnician = async (req, res, next) => {
  try {
    const technician = await Technician.findById(req.params.id);

    if (!technician) {
      return res.status(404).json({ success: false, message: 'Technician not found' });
    }

    res.status(200).json({
      success: true,
      data: technician
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Register as technician
// @route   POST /api/v1/technicians
// @access  Private
exports.registerTechnician = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    // Check if user is already a technician
    const existingTech = await Technician.findOne({ user: req.user.id });

    if (existingTech) {
      return res.status(400).json({ success: false, message: 'User is already registered as a technician' });
    }

    const technician = await Technician.create(req.body);

    // Update user role to technician
    await User.findByIdAndUpdate(req.user.id, { role: 'technician' });

    res.status(201).json({
      success: true,
      data: technician
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
