export const generateReferralCode = (seed = '') => {
  const base = (seed + Math.random().toString(36).slice(2)).toUpperCase();
  return base.replace(/[^A-Z0-9]/g, '').slice(0, 8);
};


