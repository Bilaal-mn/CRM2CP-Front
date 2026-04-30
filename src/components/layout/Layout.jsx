import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children, onNewAccount }) => {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <div className="pl-64 flex flex-col min-h-screen">
        <Topbar onNewAccount={onNewAccount} />
        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
