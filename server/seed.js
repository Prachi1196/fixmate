const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Technician = require('./models/Technician');

dotenv.config();

const techniciansData = [
  {
    name: "Rajesh Kumar",
    email: "rajesh@example.com",
    businessName: "Kumar Electricals",
    services: ["Electrician", "AC Repair"],
    bio: "Certified electrician with 8+ years of experience in residential and commercial wiring.",
    hourlyRate: 450,
    location: "Nagpur, Maharashtra",
    experienceYears: 8,
    ratingAverage: 4.8,
    completedJobs: 124
  },
  {
    name: "Sunita Deshmukh",
    email: "sunita@example.com",
    businessName: "Sunita Plumbing Works",
    services: ["Plumber"],
    bio: "Expert in leak repairs, pipe installations, and bathroom fittings.",
    hourlyRate: 350,
    location: "Pune, Maharashtra",
    experienceYears: 5,
    ratingAverage: 4.6,
    completedJobs: 89
  },
  {
    name: "Amit Sharma",
    email: "amit@example.com",
    businessName: "Amit's Tech Fix",
    services: ["Computer Repair", "Mobile Repair"],
    bio: "Hardware and software specialist for laptops, PCs, and smartphones.",
    hourlyRate: 600,
    location: "Mumbai, Maharashtra",
    experienceYears: 10,
    ratingAverage: 4.9,
    completedJobs: 215
  },
  {
    name: "Vikram Singh",
    email: "vikram@example.com",
    businessName: "Singh Home Care",
    services: ["Cleaner", "Painter"],
    bio: "Professional home cleaning and painting services with eco-friendly products.",
    hourlyRate: 300,
    location: "Nagpur, Maharashtra",
    experienceYears: 3,
    ratingAverage: 4.5,
    completedJobs: 45
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to DB for seeding...');

    // Clear existing data
    await User.deleteMany({ email: { $in: techniciansData.map(t => t.email) } });
    
    for (const tech of techniciansData) {
      // Create User
      const user = await User.create({
        fullName: tech.name,
        email: tech.email,
        password: 'password123',
        role: 'technician'
      });

      // Create Technician Profile
      await Technician.create({
        user: user._id,
        businessName: tech.businessName,
        bio: tech.bio,
        services: tech.services,
        experienceYears: tech.experienceYears,
        hourlyRate: tech.hourlyRate,
        location: tech.location,
        ratingAverage: tech.ratingAverage,
        completedJobs: tech.completedJobs,
        isVerified: true
      });
      
      console.log(`Seeded: ${tech.businessName}`);
    }

    console.log('Seeding completed successfully!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedData();
