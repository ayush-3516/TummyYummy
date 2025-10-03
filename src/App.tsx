import { useState } from 'react';
import { CustomerView } from './components/CustomerView';
import { MakerDashboard } from './components/MakerDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<'customer' | 'maker'>('customer');

  return (
    <div className="size-full">
      {currentView === 'customer' ? (
        <CustomerView onSwitchToMaker={() => setCurrentView('maker')} />
      ) : (
        <MakerDashboard onSwitchToCustomer={() => setCurrentView('customer')} />
      )}
    </div>
  );
}