import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';

const WorkingDeposit = () => {
  const { user, refreshUser } = useAuth();
  const [transactionHash, setTransactionHash] = useState('');
  const [amount, setAmount] = useState('');
  const [trc20Wallet, setTrc20Wallet] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTrc20Wallet();
  }, []);

  const fetchTrc20Wallet = async () => {
    try {
      const res = await axios.get('/api/users/trc20-wallet');
      setTrc20Wallet(res.data.trc20Wallet);
    } catch (error) {
      console.error('Error fetching TRC20 wallet:', error);
    }
  };

  const handleConfirmPayment = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      setMessage('❌ Please enter a valid amount');
      return;
    }
    
    setIsSubmitting(true);
    setMessage('');
    
    try {
      const res = await axios.post('/api/users/working-deposit/confirm', { 
        transactionHash,
        amount: parseFloat(amount)
      });
      setMessage('✅ Working deposit replenished successfully!');
      setTimeout(async () => {
        await refreshUser();
        setTransactionHash('');
        setAmount('');
      }, 2000);
    } catch (error) {
      setMessage('❌ Error confirming payment: ' + (error.response?.data?.message || 'Unknown error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Wallet address copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Working Deposit</h2>
            <p className="text-text/70">Replenish your working deposit for platform operations</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-text/70 mb-1">Current Deposit</div>
            <div className="text-3xl font-bold neon-text">
              ${(user?.workingDeposit || 0).toLocaleString()}
            </div>
          </div>
        </div>

        <div className="glass-dark p-6 rounded-lg">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">TRC20 Wallet Address:</label>
            <div className="flex gap-2">
              <code className="flex-1 px-4 py-3 bg-black/30 rounded-lg font-mono text-sm break-all">
                {trc20Wallet || 'Not configured'}
              </code>
              {trc20Wallet && (
                <button
                  onClick={() => copyToClipboard(trc20Wallet)}
                  className="px-4 py-3 bg-secondary hover:bg-secondary-dark rounded-lg transition-colors"
                >
                  Copy
                </button>
              )}
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
            <h4 className="font-semibold mb-2 text-blue-400">ℹ️ Information:</h4>
            <ul className="text-sm text-text/70 space-y-1 list-disc list-inside">
              <li>Working deposit is required for platform operations</li>
              <li>Send USDT to the wallet address above using TRC20 network</li>
              <li>Enter the amount and transaction hash below to confirm</li>
              <li>Minimum deposit: $10</li>
            </ul>
          </div>

          <form onSubmit={handleConfirmPayment} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Amount (USD)</label>
              <input
                type="number"
                step="0.01"
                min="10"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                placeholder="0.00"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Transaction Hash:</label>
              <input
                type="text"
                value={transactionHash}
                onChange={(e) => setTransactionHash(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent font-mono text-sm"
                placeholder="Enter TRC20 transaction hash"
                required
              />
              <p className="text-xs text-text/70 mt-1">Enter the transaction hash from your wallet after payment</p>
            </div>

            {message && (
              <div className={`p-3 rounded-lg ${
                message.includes('✅') 
                  ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                  : 'bg-red-500/20 border border-red-500/50 text-red-400'
              }`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-primary text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Confirming...' : '💰 Replenish Deposit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WorkingDeposit;

