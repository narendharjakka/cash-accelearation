import React from 'react';
import Avatar from '../atmos/Avatar';
import './TopBar.css';

export default function TopBar({ children }) {
  return (
    <header className="topbar-organism">
      <div className="topbar-left">
        {children}
      </div>
      <div className="topbar-right">
        <Avatar src="" alt="NJ" />
      </div>
    </header>
  );
}
