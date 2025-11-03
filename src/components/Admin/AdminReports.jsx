import { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';

const AdminReports = () => {
  const [transactions, setTransactions] = useState([]);
  const [timeRange, setTimeRange] = useState('week');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get('/api/admin/transactions');
      setTransactions(res.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const generateReportData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      day,
      volume: Math.floor(Math.random() * 100000),
      fees: Math.floor(Math.random() * 5000),
      transactions: Math.floor(Math.random() * 500)
    }));
  };

  const reportData = generateReportData();

  const calculateTotals = () => {
    const totalVolume = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
    const totalFees = totalVolume * 0.029; // 2.9% fee
    const totalTransactions = transactions.length;
    const approvedTransactions = transactions.filter(t => t.status === 'approved').length;
    
    return {
      totalVolume,
      totalFees,
      totalTransactions,
      approvedTransactions,
      approvalRate: totalTransactions > 0 ? (approvedTransactions / totalTransactions * 100).toFixed(2) : 0
    };
  };

  const totals = calculateTotals();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Reports & Analytics</h2>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="text-sm text-text/70 mb-2">Total Volume</div>
          <div className="text-3xl font-bold neon-text">${totals.totalVolume.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="text-sm text-text/70 mb-2">Total Fees</div>
          <div className="text-3xl font-bold text-yellow-400">${totals.totalFees.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="text-sm text-text/70 mb-2">Total Transactions</div>
          <div className="text-3xl font-bold text-secondary">{totals.totalTransactions}</div>
        </div>
        <div className="card">
          <div className="text-sm text-text/70 mb-2">Approval Rate</div>
          <div className="text-3xl font-bold text-green-400">{totals.approvalRate}%</div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Weekly Volume & Fees</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={reportData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155' }}
              labelStyle={{ color: '#E2E8F0' }}
            />
            <Legend />
            <Area type="monotone" dataKey="volume" stackId="1" stroke="#00E5A0" fill="#00E5A0" fillOpacity={0.3} />
            <Area type="monotone" dataKey="fees" stackId="2" stroke="#6366F1" fill="#6366F1" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Transaction Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={reportData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155' }}
              labelStyle={{ color: '#E2E8F0' }}
            />
            <Legend />
            <Line type="monotone" dataKey="transactions" stroke="#00E5A0" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminReports;

