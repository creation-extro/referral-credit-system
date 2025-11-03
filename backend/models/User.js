import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  referralCode: { type: String, required: true, unique: true },
  referredBy: { type: String, default: null }, // referralCode of referrer
  credits: { type: Number, default: 0 },
  hasPurchased: { type: Boolean, default: false },
  referredUsers: { type: [String], default: [] } // emails of referred users
}, { timestamps: true });

export default mongoose.model('User', UserSchema);


