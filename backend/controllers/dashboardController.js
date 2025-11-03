import User from '../models/User.js';

export const getDashboard = async (req, res) => {
  try {
    const me = await User.findById(req.user.id).lean();
    if (!me) return res.status(404).json({ message: 'User not found' });

    // Total referred users tracked in array
    const totalReferred = me.referredUsers?.length || 0;

    // Converted users: referred users who have hasPurchased = true
    const convertedUsers = await User.countDocuments({
      referredBy: me.referralCode,
      hasPurchased: true
    });

    const totalCredits = me.credits;

    const appBase = process.env.APP_BASE_URL || 'http://localhost:5173';
    const referralLink = `${appBase}/register?r=${me.referralCode}`;

    return res.json({
      totalReferred,
      convertedUsers,
      totalCredits,
      referralLink
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
};


