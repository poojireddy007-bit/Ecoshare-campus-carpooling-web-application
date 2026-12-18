import { Router } from 'express';
import Booking from '../models/Booking.js';
import Ride from '../models/Ride.js';
import { protect } from '../middleware/auth.js';
const router = Router();

router.post('/:rideId', protect, async (req, res, next) => {
  let reservedRide;
  try {
    reservedRide = await Ride.findOneAndUpdate(
      { _id: req.params.rideId, status: 'active', availableSeats: { $gte: 1 }, driver: { $ne: req.user._id } },
      { $inc: { availableSeats: -1 } }, { new: true }
    );
    if (!reservedRide) return res.status(400).json({ message: 'No seats available, or you cannot book your own ride.' });
    const booking = await Booking.create({ ride: reservedRide._id, student: req.user._id });
    res.status(201).json({ booking, message: 'Seat booked successfully.' });
  } catch (e) {
    if (reservedRide) await Ride.updateOne({ _id: reservedRide._id }, { $inc: { availableSeats: 1 } }).catch(() => {});
    if (e.code === 11000) return res.status(409).json({ message: 'You already have an active booking for this ride.' });
    next(e);
  }
});

router.get('/mine', protect, async (req, res, next) => {
  try {
    const bookings = await Booking.find({ student: req.user._id }).populate({
      path: 'ride', populate: { path: 'driver', select: 'name phone email' }
    }).sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (e) { next(e); }
});

router.delete('/:id', protect, async (req, res, next) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, student: req.user._id, status: 'confirmed' },
      { status: 'cancelled' }, { new: true }
    );
    if (!booking) return res.status(404).json({ message: 'Active booking not found.' });
    await Ride.updateOne({ _id: booking.ride, status: 'active' }, { $inc: { availableSeats: booking.seats } });
    res.json({ message: 'Booking cancelled.' });
  } catch (e) { next(e); }
});
export default router;
