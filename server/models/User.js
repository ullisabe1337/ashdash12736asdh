const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  balance: {
    type: Number,
    default: 0
  },
  workingDeposit: {
    type: Number,
    default: 0
  },
  depositAmount: {
    type: Number,
    default: 0
  },
  depositPaid: {
    type: Boolean,
    default: false
  },
  trc20Wallet: {
    type: String,
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);

// Удаление старого индекса apiKey при подключении к базе
mongoose.connection.once('connected', async () => {
  try {
    const indexes = await User.collection.getIndexes();
    if (indexes.apiKey_1) {
      await User.collection.dropIndex('apiKey_1');
      console.log('✓ Removed old apiKey_1 index');
    }
  } catch (error) {
    // Игнорируем ошибки если индекс не существует или уже удален
    if (error.code !== 27) { // 27 = IndexNotFound
      console.log('Note: Could not remove apiKey_1 index:', error.message);
    }
  }
});

module.exports = User;

