import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from '../components/Dashboard/Sidebar';
import Header from '../components/Dashboard/Header';
import DashboardHome from '../components/Dashboard/DashboardHome';
import Transactions from '../components/Dashboard/Transactions';
import APIKeys from '../components/Dashboard/APIKeys';
import PaymentLinks from '../components/Dashboard/PaymentLinks';
import Settings from '../components/Dashboard/Settings';
import DepositPayment from '../components/Dashboard/DepositPayment';
import WorkingDeposit from '../components/Dashboard/WorkingDeposit';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { user, loading } = useAuth();

  // Проверка депозита при загрузке
  useEffect(() => {
    if (!loading && user && user.role === 'user' && user.depositAmount > 0 && !user.depositPaid) {
      setActiveSection('deposit');
    }
  }, [user, loading]);

  // Обработка события навигации на депозит
  useEffect(() => {
    const handleNavigate = () => {
      setActiveSection('deposit');
    };
    const handleNavigateWorkingDeposit = () => {
      setActiveSection('working-deposit');
    };
    window.addEventListener('navigateToDeposit', handleNavigate);
    window.addEventListener('navigateToWorkingDeposit', handleNavigateWorkingDeposit);
    return () => {
      window.removeEventListener('navigateToDeposit', handleNavigate);
      window.removeEventListener('navigateToWorkingDeposit', handleNavigateWorkingDeposit);
    };
  }, []);

  const renderSection = () => {
    // Если депозит не оплачен, показываем только страницу депозита
    const isInactive = user?.role === 'user' && user?.depositAmount > 0 && !user?.depositPaid;
    
    if (isInactive && activeSection !== 'deposit') {
      return <DepositPayment />;
    }

    switch (activeSection) {
      case 'home':
        return <DashboardHome />;
      case 'transactions':
        return <Transactions />;
      case 'api-keys':
        return <APIKeys />;
      case 'payment-links':
        return <PaymentLinks />;
      case 'settings':
        return <Settings />;
      case 'deposit':
        return <DepositPayment />;
      case 'working-deposit':
        return <WorkingDeposit />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          {renderSection()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

