const express = require('express');
const Trip = require('../models/Trip');
const { authenticateJWT, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

// Create trip (admin only)
router.post('/', authenticateJWT, adminOnly, async (req, res) => {
  const { from, to, date, price, totalSeats } = req.body;
  const availableSeats = Array.from({ length: totalSeats }, (_, i) => `A${i+1}`);
  const trip = new Trip({ from, to, date, price, totalSeats, availableSeats });
  await trip.save();
  res.status(201).json(trip);
});

// Read trips
router.get('/', async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
});

// Update trip (admin only)
router.put('/:id', authenticateJWT, adminOnly, async (req, res) => {
  const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(trip);
});

// Delete trip (admin only)
router.delete('/:id', authenticateJWT, adminOnly, async (req, res) => {
  await Trip.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
