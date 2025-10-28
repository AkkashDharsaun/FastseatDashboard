import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import { Wind } from 'lucide-react';

const Dashboard = ({ onLogout }) => {
  const [showToggle, setShowToggle] = useState(true);
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar onLogout={onLogout} showToggle={showToggle} setShowToggle={setShowToggle} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main
          className={`flex-1 overflow-x-hidden overflow-y-auto p-6 
          ${showToggle ? 'mt-15 lg:mt-0' : 'mt-0'}`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
