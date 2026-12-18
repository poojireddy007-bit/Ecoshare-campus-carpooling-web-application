import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  phone: { type: String, default: '' },
  department: { type: String, default: '' },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  isApproved: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('User', userSchema);
