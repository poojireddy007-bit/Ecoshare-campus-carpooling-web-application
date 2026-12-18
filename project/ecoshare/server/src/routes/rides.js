import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import Ride from '../models/Ride.js';
import Booking from '../models/Booking.js';
import { protect } from '../middleware/auth.js';
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const query = { status: 'active', availableSeats: { $gt: 0 }, travelDate: { $gte: new Date(new Date().setHours(0,0,0,0)) } };
    if (req.query.from) query.from = { $regex: req.query.from, $options: 'i' };
    if (req.query.to) query.to = { $regex: req.query.to, $options: 'i' };
    if (req.query.date) {
      const start = new Date(`${req.query.date}T00:00:00`);
      const end = new Date(`${req.query.date}T23:59:59.999`);
      query.travelDate = { $gte: start, $lte: end };
    }
    const rides = await Ride.find(query).populate('driver', 'name department').sort({ travelDate: 1, departureTime: 1 });
    res.json({ rides });
  } catch (e) { next(e); }
});

router.post('/', protect, [
  body('from').trim().notEmpty(), body('to').trim().notEmpty(),
  body('departureTime').notEmpty(), body('travelDate').isISO8601(),
  body('totalSeats').isInt({ min: 1, max: 8 })
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: 'Please check all required ride details.' });
    const ride = await Ride.create({ ...req.body, driver: req.user._id, availableSeats: Number(req.body.totalSeats) });
    res.status(201).json({ ride });
  } catch (e) { next(e); }
});

router.get('/mine', protect, async (req, res, next) => {
  try {
    const rides = await Ride.find({ driver: req.user._id }).sort({ createdAt: -1 });
    res.json({ rides });
  } catch (e) { next(e); }
});

router.delete('/:id', protect, async (req, res, next) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ message: 'Ride not found.' });
    if (String(ride.driver) !== String(req.user._id) && req.user.role !== 'admin')
      return res.status(403).json({ message: 'You cannot cancel this ride.' });
    ride.status = 'cancelled'; await ride.save();
    await Booking.updateMany({ ride: ride._id, status: 'confirmed' }, { status: 'cancelled' });
    res.json({ message: 'Ride cancelled.' });
  } catch (e) { next(e); }
});
export default router;
