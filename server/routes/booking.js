const express = require('express');
const Booking = require('../models/Booking');
const Trip = require('../models/Trip');
const { authenticateJWT } = require('../middleware/authMiddleware');
const router = express.Router();

// Create booking (user)
router.post('/', authenticateJWT, async (req, res) => {
  const { tripId, seats } = req.body;

  // Remove seats from trip
  const trip = await Trip.findById(tripId);
  trip.availableSeats = trip.availableSeats.filter(seat => !seats.includes(seat));
  await trip.save();

  const booking = new Booking({
    user: req.user.id,
    trip: tripId,
    seats,
    status: 'confirmed'
  });
  await booking.save();
  res.status(201).json(booking);
});

// Get user bookings
router.get('/my', authenticateJWT, async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).populate('trip');
  res.json(bookings);
});

// Cancel booking
router.delete('/:id', authenticateJWT, async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: 'Booking cancelled' });
});

module.exports = router;
