import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';

const DepositPayment = () => {
  const { user, refreshUser } = useAuth();
  const [transactionHash, setTransactionHash] = useState('');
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
    setIsSubmitting(true);
    setMessage('');
    
    try {
      const res = await axios.post('/api/users/deposit/confirm', { transactionHash });
      setMessage('✅ Deposit confirmed successfully! Your account is now active.');
      setTimeout(async () => {
        await refreshUser();
        window.location.reload();
      }, 2000);
    } catch (error) {
      setMessage('❌ Error confirming deposit: ' + (error.response?.data?.message || 'Unknown error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Wallet address copied to clipboard!');
  };

  // Проверка: показываем форму только если депозит требуется и не оплачен
  const needsDeposit = user && user.role === 'user' && user.depositAmount > 0 && !user.depositPaid;

  if (!user || !needsDeposit) {
    return (
      <div className="card">
        <div className="text-center py-8">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-2xl font-semibold mb-2 neon-text">Deposit Paid</h3>
          <p className="text-text/70">
            {!user?.depositAmount || user.depositAmount === 0 
              ? 'No deposit required for your account.'
              : 'Your security deposit has been paid. Account is active.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card border-2 border-yellow-500/50">
        <div className="flex items-start gap-4 mb-6">
          <div className="text-4xl">⚠️</div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2 text-yellow-400">Account Inactive</h2>
            <p className="text-text/70">
              Your account requires a security deposit to be activated. Please make a payment to the TRC20 wallet address below.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-dark p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <span className="text-text/70">Required Deposit:</span>
              <span className="text-3xl font-bold neon-text">${user.depositAmount}</span>
            </div>
            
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

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4">
              <h4 className="font-semibold mb-2 text-blue-400">⚠️ Important:</h4>
              <ul className="text-sm text-text/70 space-y-1 list-disc list-inside">
                <li>Send exactly <strong>${user.depositAmount} USDT</strong> to the wallet address above</li>
                <li>Use TRC20 network (Tron)</li>
                <li>After payment, enter your transaction hash below to confirm</li>
                <li>Account will be activated after confirmation</li>
              </ul>
            </div>

            <form onSubmit={handleConfirmPayment} className="space-y-4">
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
                {isSubmitting ? 'Confirming...' : 'Confirm Payment'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepositPayment;

