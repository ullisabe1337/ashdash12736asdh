import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const { user, logout } = useAuth();
  const isInactive = user?.role === 'user' && user?.depositAmount > 0 && !user?.depositPaid;

  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: '📊' },
    { id: 'transactions', label: 'Transactions', icon: '💳' },
    { id: 'api-keys', label: 'API Keys', icon: '🔑' },
    { id: 'payment-links', label: 'Payment Links', icon: '🔗' },
    { id: 'deposit', label: 'Security Deposit', icon: '💎' },
    { id: 'working-deposit', label: 'Working Deposit', icon: '💰' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  if (user?.role === 'admin') {
    menuItems.push({ id: 'admin', label: 'Admin Panel', icon: '👑' });
  }

  return (
    <div className="w-64 glass-dark min-h-screen p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold neon-text">Gate2Pay</h1>
      </div>
      
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => {
          // Если депозит не оплачен, показываем только Deposit
          if (isInactive && item.id !== 'deposit' && item.id !== 'admin') {
            return null;
          }
          
          if (item.id === 'admin') {
            return (
              <Link
                key={item.id}
                to="/admin"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          }
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeSection === item.id
                  ? 'bg-accent/20 text-accent border border-accent/30'
                  : 'hover:bg-white/10'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="pt-8">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

