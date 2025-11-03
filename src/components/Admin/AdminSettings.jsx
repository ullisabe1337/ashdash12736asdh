import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';

const AdminSettings = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    username: user?.username || '',
    theme: 'dark'
  });
  const [trc20Wallet, setTrc20Wallet] = useState('');
  const [message, setMessage] = useState('');
  const [walletMessage, setWalletMessage] = useState('');

  useEffect(() => {
    fetchTrc20Wallet();
  }, []);

  const fetchTrc20Wallet = async () => {
    try {
      const res = await axios.get('/api/admin/config/wallet');
      setTrc20Wallet(res.data.trc20Wallet || '');
    } catch (error) {
      console.error('Error fetching TRC20 wallet:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/users/me', formData);
      setMessage('Settings updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error updating settings');
    }
  };

  const handleTrc20WalletSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/admin/config/wallet', { trc20Wallet });
      setWalletMessage('TRC20 wallet address updated successfully!');
      setTimeout(() => setWalletMessage(''), 3000);
    } catch (error) {
      setWalletMessage('Error updating wallet address: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Admin Settings</h2>

      <div className="card">
        <h3 className="text-xl font-semibold mb-6">General Settings</h3>
        
        {message && (
          <div className={`mb-4 p-3 rounded-lg ${
            message.includes('success') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Admin Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg opacity-50 cursor-not-allowed"
            />
            <p className="text-sm text-text/70 mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Site Theme</label>
            <select
              value={formData.theme}
              onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Save Changes
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-6">TRC20 Wallet Configuration</h3>
        
        {walletMessage && (
          <div className={`mb-4 p-3 rounded-lg ${
            walletMessage.includes('success') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}>
            {walletMessage}
          </div>
        )}

        <form onSubmit={handleTrc20WalletSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">TRC20 Wallet Address</label>
            <input
              type="text"
              value={trc20Wallet}
              onChange={(e) => setTrc20Wallet(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent font-mono text-sm"
              placeholder="TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
            />
            <p className="text-xs text-text/70 mt-1">
              This wallet address will be used for all deposit payments (security deposit and working deposit)
            </p>
          </div>
          <button type="submit" className="btn-primary">
            Save Wallet Address
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Platform Information</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-text/70">Platform Name:</span>
            <span>Gate2Pay</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text/70">Version:</span>
            <span>1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text/70">Admin Role:</span>
            <span className="capitalize">{user?.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;

