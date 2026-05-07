const express = require('express');
const {
  getTechnicians,
  getTechnician,
  registerTechnician
} = require('../controllers/technicianController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router
  .route('/')
  .get(getTechnicians)
  .post(protect, registerTechnician);

router
  .route('/:id')
  .get(getTechnician);

module.exports = router;
