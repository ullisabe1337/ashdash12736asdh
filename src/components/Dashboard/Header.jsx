import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user } = useAuth();
  const isInactive = user?.role === 'user' && user?.depositAmount > 0 && !user?.depositPaid;

  return (
    <header className="glass-dark p-6 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold">Welcome back, {user?.username}</h2>
        <p className="text-text/70">
          {isInactive ? 'Account inactive - Deposit required' : 'Manage your payments and transactions'}
        </p>
      </div>
      <div className="flex items-center gap-6">
        {isInactive && (
          <div className="px-4 py-2 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
            <div className="text-sm text-yellow-400 font-semibold">⚠️ Account Inactive</div>
          </div>
        )}
        <div className="text-right">
          <div className="text-sm text-text/70">Working Deposit</div>
          <div className="text-xl font-bold text-secondary">
            ${(user?.workingDeposit || 0).toLocaleString()}
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-text/70">Balance</div>
          <div className="text-2xl font-bold neon-text">
            ${(user?.balance || 0).toLocaleString()}
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-xl">
          {user?.username?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Header;

