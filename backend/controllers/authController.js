import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { generateReferralCode } from '../utils/generateReferralCode.js';

const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export const register = async (req, res) => {
  try {
    const { name, email, password, referralCode: incomingReferralCode } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);

    // Generate unique referral code
    let referralCode = generateReferralCode(email);
    // Ensure uniqueness by regenerating on conflict
    while (await User.findOne({ referralCode })) {
      referralCode = generateReferralCode(email + Date.now());
    }

    let referredBy = null;
    if (incomingReferralCode) {
      const referrer = await User.findOne({ referralCode: incomingReferralCode });
      if (!referrer) {
        return res.status(400).json({ message: 'Invalid referral code' });
      }
      if (referrer.email === email) {
        return res.status(400).json({ message: 'Self-referral is not allowed' });
      }
      referredBy = incomingReferralCode;
    }

    const user = await User.create({
      name,
      email,
      password: hashed,
      referralCode,
      referredBy
    });

    // Track referred user email for referrer (for stats)
    if (referredBy) {
      await User.updateOne(
        { referralCode: referredBy },
        { $addToSet: { referredUsers: email } }
      );
    }

    const token = createToken(user._id.toString());
    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        referralCode: user.referralCode,
        credits: user.credits
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    const token = createToken(user._id.toString());
    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        referralCode: user.referralCode,
        credits: user.credits
      }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Login failed' });
  }
};

export const me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).lean();
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      referralCode: user.referralCode,
      credits: user.credits
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch user' });
  }
};


