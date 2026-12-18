import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  ride: { type: mongoose.Schema.Types.ObjectId, ref: 'Ride', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seats: { type: Number, default: 1, min: 1, max: 4 },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' }
}, { timestamps: true });
bookingSchema.index({ ride: 1, student: 1 }, { unique: true, partialFilterExpression: { status: 'confirmed' } });
export default mongoose.model('Booking', bookingSchema);
