const mongoose = require('mongoose');

const technicianSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  businessName: {
    type: String,
    required: [true, 'Please add a business name'],
    trim: true
  },
  bio: {
    type: String,
    required: [true, 'Please add a bio'],
    maxlength: [500, 'Bio cannot be more than 500 characters']
  },
  profilePicture: {
    type: String,
    default: 'default-profile.png'
  },
  services: {
    type: [String],
    required: [true, 'Please add at least one service'],
    enum: ['Electrician', 'Plumber', 'Carpenter', 'Mechanic', 'Painter', 'AC Repair', 'Cleaner', 'Computer Repair', 'Vehicle Repair', 'Mobile Repair']
  },
  experienceYears: {
    type: Number,
    required: [true, 'Please add years of experience'],
    min: 0
  },
  hourlyRate: {
    type: Number,
    required: [true, 'Please add an hourly rate'],
    min: 1
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  ratingAverage: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalJobs: {
    type: Number,
    default: 0
  },
  completedJobs: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Technician', technicianSchema);
