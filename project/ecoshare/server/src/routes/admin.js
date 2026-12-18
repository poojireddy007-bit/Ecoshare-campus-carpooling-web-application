import { Router } from 'express';
import User from '../models/User.js';
import Ride from '../models/Ride.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.use(protect, adminOnly);

router.get('/stats', async (_req, res, next) => {
  try {
    const [students, rides, pending] = await Promise.all([
      User.countDocuments({ role: 'student' }), Ride.countDocuments(), User.countDocuments({ role: 'student', isApproved: false })
    ]);
    res.json({ students, rides, pending });
  } catch (e) { next(e); }
});
router.get('/students', async (_req, res, next) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 });
    res.json({ students });
  } catch (e) { next(e); }
});
router.patch('/students/:id/approval', async (req, res, next) => {
  try {
    const user = await User.findOneAndUpdate({ _id: req.params.id, role: 'student' },
      { isApproved: Boolean(req.body.isApproved) }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'Student not found.' });
    res.json({ user });
  } catch (e) { next(e); }
});
router.delete('/students/:id', async (req, res, next) => {
  try {
    const user = await User.findOneAndDelete({ _id: req.params.id, role: 'student' });
    if (!user) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student account deleted.' });
  } catch (e) { next(e); }
});
export default router;
