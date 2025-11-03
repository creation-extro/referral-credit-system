import User from '../models/User.js';

export const simulatePurchase = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.hasPurchased) {
      return res.status(400).json({ message: 'Purchase already completed' });
    }

    // First purchase
    user.hasPurchased = true;
    user.credits += 2; // referred user gets 2

    // Credit referrer if exists
    if (user.referredBy) {
      await User.updateOne({ referralCode: user.referredBy }, { $inc: { credits: 2 } });
    }

    await user.save();

    return res.json({ message: 'Purchase successful, credits awarded', credits: user.credits });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Purchase failed' });
  }
};


