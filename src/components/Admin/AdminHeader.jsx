import { useAuth } from '../../contexts/AuthContext';

const AdminHeader = () => {
  const { user } = useAuth();

  return (
    <header className="glass-dark p-6 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <p className="text-text/70">Manage platform and users</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-sm text-text/70">Admin</div>
          <div className="text-xl font-bold neon-text">{user?.username}</div>
        </div>
        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-xl">
          {user?.username?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;

