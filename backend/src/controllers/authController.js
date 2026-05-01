const User = require('../models/User');
const { signToken } = require('../utils/jwt');

function tokenFor(user) {
  return signToken({ sub: user._id.toString(), role: user.role });
}

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });

    // Only allow self-assigning admin if no admin exists yet (bootstrap)
    let assignedRole = 'user';
    if (role === 'admin') {
      const adminCount = await User.countDocuments({ role: 'admin' });
      if (adminCount === 0) assignedRole = 'admin';
    }

    const user = await User.create({ name, email, password, role: assignedRole });
    const token = tokenFor(user);
    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = tokenFor(user);
    res.json({ user, token });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};
