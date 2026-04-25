import React from 'react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {children}
    </div>
  );
};

export default Layout;