import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const DashboardHome = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    declined: 0
  });

  const needsDeposit = user && user.role === 'user' && user.depositAmount > 0 && !user.depositPaid;

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get('/api/transactions');
      setTransactions(res.data);
      
      const statsData = {
        total: res.data.length,
        approved: res.data.filter(t => t.status === 'approved').length,
        pending: res.data.filter(t => t.status === 'pending').length,
        declined: res.data.filter(t => t.status === 'declined').length
      };
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  // Generate weekly chart data
  const generateChartData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      amount: Math.floor(Math.random() * 10000)
    }));
  };

  const chartData = generateChartData();

  const statCards = [
    { label: 'Total Transactions', value: stats.total, color: 'text-secondary' },
    { label: 'Approved', value: stats.approved, color: 'text-green-400' },
    { label: 'Pending', value: stats.pending, color: 'text-yellow-400' },
    { label: 'Declined', value: stats.declined, color: 'text-red-400' }
  ];

  return (
    <div className="space-y-6">
      {needsDeposit && (
        <div className="card border-2 border-yellow-500/50 bg-yellow-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-4xl">⚠️</div>
              <div>
                <h3 className="text-xl font-semibold text-yellow-400 mb-1">Account Inactive - Deposit Required</h3>
                <p className="text-text/70">
                  You need to pay a security deposit of <strong className="text-yellow-400">${user.depositAmount}</strong> to activate your account.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                // Переход на страницу депозита через изменение активной секции
                const event = new CustomEvent('navigateToDeposit');
                window.dispatchEvent(event);
              }}
              className="btn-primary text-lg px-6 py-3"
            >
              💎 Pay Deposit
            </button>
          </div>
        </div>
      )}

      <div className="card border-2 border-secondary/50 bg-secondary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-4xl">💰</div>
            <div>
              <h3 className="text-xl font-semibold text-secondary mb-1">Working Deposit</h3>
              <p className="text-text/70">
                Current balance: <strong className="text-secondary">${(user?.workingDeposit || 0).toLocaleString()}</strong>
              </p>
              <p className="text-sm text-text/60 mt-1">
                Working deposit is required for platform operations. Replenish it when needed.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const event = new CustomEvent('navigateToWorkingDeposit');
              window.dispatchEvent(event);
            }}
            className="btn-secondary text-lg px-6 py-3"
          >
            💰 Replenish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="text-sm text-text/70 mb-2">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Weekly Transactions</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155' }}
              labelStyle={{ color: '#E2E8F0' }}
            />
            <Legend />
            <Line type="monotone" dataKey="amount" stroke="#00E5A0" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Amount</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Type</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((transaction) => (
                <tr key={transaction._id} className="border-b border-white/5">
                  <td className="py-3 px-4">
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">${transaction.amount}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      transaction.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                      transaction.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">{transaction.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

