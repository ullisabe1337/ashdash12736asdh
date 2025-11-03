const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const { getConfig } = require('../utils/config');

const router = express.Router();

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get TRC20 wallet address
router.get('/trc20-wallet', auth, async (req, res) => {
  try {
    const config = getConfig();
    res.json({ trc20Wallet: config.trc20Wallet || '' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user
router.put('/me', auth, async (req, res) => {
  try {
    const { username, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { username, avatar },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Confirm deposit payment
router.post('/deposit/confirm', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // В реальном приложении здесь должна быть проверка транзакции в блокчейне
    // Для демо просто подтверждаем оплату
    user.depositPaid = true;
    await user.save();
    
    res.json({ message: 'Deposit confirmed', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Confirm working deposit replenishment
router.post('/working-deposit/confirm', auth, async (req, res) => {
  try {
    const { transactionHash, amount } = req.body;
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }
    
    if (amount < 10) {
      return res.status(400).json({ message: 'Minimum deposit amount is $10' });
    }
    
    // В реальном приложении здесь должна быть проверка транзакции в блокчейне
    // Для демо просто добавляем сумму к рабочему депозиту
    user.workingDeposit = (user.workingDeposit || 0) + parseFloat(amount);
    await user.save();
    
    res.json({ message: 'Working deposit replenished', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

