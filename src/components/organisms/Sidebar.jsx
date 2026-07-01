import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../atmos/Icon';
import Heading from '../atmos/Heading';
import NavItem from '../molecules/NavItem';
import './Sidebar.css';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  return (
    <aside className="sidebar-organism">
      <div className="sidebar-top-section">
        {/* Logo and Brand */}
        <div className="sidebar-brand">
          <Icon name="seeder" size={28} className="sidebar-logo" />
          <Heading level={3} className="sidebar-brand-name">Seeder</Heading>
        </div>

        {/* Navigation list */}
        <nav className="sidebar-nav">
          <NavItem 
            icon="home" 
            label="Home" 
            active={currentPath === '/' || currentPath === '/home'} 
            onClick={() => navigate('/')} 
          />
          <NavItem 
            icon="acceleration" 
            label="Cash Acceleration" 
            active={currentPath === '/cash' || currentPath === '/cash-acceleration'} 
            onClick={() => navigate('/cash')} 
          />
        </nav>
      </div>

      {/* Bottom item */}
      <div className="sidebar-bottom-section">
        <NavItem 
          icon="watch" 
          label="Watch how to" 
          active={false} 
          onClick={() => alert('Watch tutorial coming soon!')} 
        />
      </div>
    </aside>
  );
}
