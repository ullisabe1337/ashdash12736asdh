import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user',
    depositAmount: ''
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/admin/users');
      setUsers(res.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/users', newUser);
      fetchUsers();
      setShowModal(false);
      setNewUser({ username: '', email: '', password: '', role: 'user', depositAmount: '' });
      setSuccessMessage(`Account "${newUser.username}" created successfully!`);
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error) {
      alert('Error creating user: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`/api/admin/users/${id}`);
      fetchUsers();
    } catch (error) {
      alert('Error deleting user');
    }
  };

  const handleActivateAccount = async (id) => {
    if (!confirm('Activate this account? This will mark the deposit as paid.')) return;
    try {
      await axios.post(`/api/admin/users/${id}/activate`);
      setSuccessMessage('Account activated successfully!');
      setTimeout(() => setSuccessMessage(''), 5000);
      fetchUsers();
    } catch (error) {
      alert('Error activating account: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  const handleDeactivateAccount = async (id) => {
    if (!confirm('Deactivate this account? User will need to pay deposit again.')) return;
    try {
      await axios.post(`/api/admin/users/${id}/deactivate`);
      setSuccessMessage('Account deactivated.');
      setTimeout(() => setSuccessMessage(''), 5000);
      fetchUsers();
    } catch (error) {
      alert('Error deactivating account: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Users Management</h2>
        <button 
          onClick={() => setShowModal(true)} 
          className="btn-primary text-lg px-6 py-3"
        >
          ➕ Create Account
        </button>
      </div>

      {successMessage && (
        <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400">
          {successMessage}
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4">Username</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Role</th>
                <th className="text-left py-3 px-4">Deposit</th>
                <th className="text-left py-3 px-4">Balance</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Created</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 px-4">{user.username}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    ${user.depositAmount || 0}
                    {user.depositPaid ? (
                      <span className="ml-2 text-green-400 text-xs">✓ Paid</span>
                    ) : user.depositAmount > 0 ? (
                      <span className="ml-2 text-yellow-400 text-xs">Pending</span>
                    ) : (
                      <span className="ml-2 text-gray-400 text-xs">Not set</span>
                    )}
                  </td>
                  <td className="py-3 px-4">${user.balance || 0}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      user.depositPaid || user.role === 'admin' || !user.depositAmount
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {user.depositPaid || user.role === 'admin' || !user.depositAmount ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      {user.role === 'user' && user.depositAmount > 0 && !user.depositPaid && (
                        <button
                          onClick={() => handleActivateAccount(user._id)}
                          className="px-3 py-1 bg-green-500/20 hover:bg-green-500/30 rounded text-sm transition-colors"
                          title="Activate account"
                        >
                          ✓ Activate
                        </button>
                      )}
                      {user.role === 'user' && user.depositPaid && (
                        <button
                          onClick={() => handleDeactivateAccount(user._id)}
                          className="px-3 py-1 bg-yellow-500/20 hover:bg-yellow-500/30 rounded text-sm transition-colors"
                          title="Deactivate account"
                        >
                          ⚠ Deactivate
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 rounded text-sm transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="card max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-semibold neon-text">Create New Account</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-text/70 hover:text-text transition-colors text-2xl"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                  placeholder="Enter username"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                  placeholder="user@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                  placeholder="Enter password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Role</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {newUser.role === 'user' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Deposit Amount (USD)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={newUser.depositAmount}
                      onChange={(e) => setNewUser({ ...newUser, depositAmount: e.target.value })}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                      placeholder="0.00"
                      min="0"
                    />
                    <p className="text-xs text-text/70 mt-1">Security deposit required for account activation</p>
                  </div>
                </>
              )}
              <div className="flex gap-2 pt-4">
                <button type="submit" className="flex-1 btn-primary">
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;

