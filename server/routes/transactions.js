const express = require('express');
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');

const router = express.Router();

// Get user transactions
router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create fake transaction
router.post('/', auth, async (req, res) => {
  try {
    const { amount, type, description } = req.body;
    const statuses = ['approved', 'pending', 'declined'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    const transaction = new Transaction({
      userId: req.userId,
      amount: amount || (Math.random() * 10000).toFixed(2),
      type: type || 'payment',
      status: randomStatus,
      description: description || 'Payment transaction'
    });
    
    await transaction.save();
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

