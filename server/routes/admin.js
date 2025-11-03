const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const { getConfig } = require('../utils/config');

const router = express.Router();

// Admin middleware
const adminAuth = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users
router.get('/users', auth, adminAuth, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create user
router.post('/users', auth, adminAuth, async (req, res) => {
  try {
    const { username, email, password, role, depositAmount } = req.body;
    const depositAmountNum = depositAmount && depositAmount !== '' ? parseFloat(depositAmount) : 0;
    
    const user = new User({ 
      username, 
      email, 
      password, 
      role: role || 'user',
      depositAmount: depositAmountNum,
      trc20Wallet: '', // Больше не используется, адрес берется из config.json
      depositPaid: role === 'admin' ? true : false // Админы не требуют депозита, обычные пользователи начинают с depositPaid = false
    });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete user
router.delete('/users/:id', auth, adminAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Activate user account (confirm deposit payment)
router.post('/users/:id/activate', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.depositPaid = true;
    await user.save();
    
    res.json({ message: 'Account activated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Deactivate user account (for testing/management)
router.post('/users/:id/deactivate', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Не деактивируем админов
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot deactivate admin account' });
    }
    
    user.depositPaid = false;
    await user.save();
    
    res.json({ message: 'Account deactivated', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all transactions
router.get('/transactions', auth, adminAuth, async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('userId', 'username email')
      .sort({ createdAt: -1 })
      .limit(1000);
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get statistics
router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTransactions = await Transaction.countDocuments();
    const approvedTransactions = await Transaction.countDocuments({ status: 'approved' });
    const totalVolume = await Transaction.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      totalUsers,
      totalTransactions,
      approvedTransactions,
      totalVolume: totalVolume[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get TRC20 wallet address from config
router.get('/config/wallet', auth, adminAuth, async (req, res) => {
  try {
    const config = getConfig();
    res.json({ trc20Wallet: config.trc20Wallet || '' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update TRC20 wallet address in config
router.put('/config/wallet', auth, adminAuth, async (req, res) => {
  try {
    const { trc20Wallet } = req.body;
    const { updateConfig } = require('../utils/config');
    const config = updateConfig({ trc20Wallet });
    res.json({ message: 'Wallet address updated', trc20Wallet: config.trc20Wallet });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

