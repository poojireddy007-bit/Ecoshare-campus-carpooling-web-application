import mongoose from 'mongoose';
const rideSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  from: { type: String, required: true, trim: true },
  to: { type: String, required: true, trim: true },
  travelDate: { type: Date, required: true },
  departureTime: { type: String, required: true },
  totalSeats: { type: Number, required: true, min: 1, max: 8 },
  availableSeats: { type: Number, required: true, min: 0, max: 8 },
  vehicle: { type: String, default: '' },
  pricePerSeat: { type: Number, default: 0, min: 0 },
  notes: { type: String, default: '', maxlength: 500 },
  status: { type: String, enum: ['active', 'cancelled', 'completed'], default: 'active' }
}, { timestamps: true });
export default mongoose.model('Ride', rideSchema);
