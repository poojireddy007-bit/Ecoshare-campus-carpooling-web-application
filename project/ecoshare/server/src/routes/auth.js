import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const router = Router();

const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email, phone: user.phone,
  department: user.department, role: user.role, isApproved: user.isApproved });

router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required.'),
  body('email').isEmail().withMessage('Enter a valid email.'),
  body('password').isLength({ min: 6 }).withMessage('Password must contain at least 6 characters.')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const name = req.body.name.trim(), email = req.body.email.toLowerCase().trim();
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered.' });
    const domains = (process.env.ALLOWED_EMAIL_DOMAINS || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
    const domain = email.split('@')[1];
    if (domains.length && !domains.includes(domain)) return res.status(403).json({ message: 'Please use an approved college email address.' });
    const adminEmail = (process.env.ADMIN_EMAIL || '').toLowerCase();
    const password = await bcrypt.hash(req.body.password, 12);
    const user = await User.create({ name, email, password, phone: req.body.phone || '',
      department: req.body.department || '', role: email === adminEmail ? 'admin' : 'student' });
    res.status(201).json({ token: tokenFor(user._id), user: safeUser(user) });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const email = (req.body.email || '').toLowerCase().trim();
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(req.body.password || '', user.password)))
      return res.status(401).json({ message: 'Incorrect email or password.' });
    if (!user.isApproved) return res.status(403).json({ message: 'Your account is awaiting admin approval.' });
    res.json({ token: tokenFor(user._id), user: safeUser(user) });
  } catch (e) { next(e); }
});

router.get('/me', protect, (req, res) => res.json({ user: safeUser(req.user) }));
router.put('/me', protect, async (req, res, next) => {
  try {
    const allowed = ['name', 'phone', 'department'];
    allowed.forEach(k => { if (req.body[k] !== undefined) req.user[k] = req.body[k]; });
    await req.user.save();
    res.json({ user: safeUser(req.user) });
  } catch (e) { next(e); }
});
export default router;
