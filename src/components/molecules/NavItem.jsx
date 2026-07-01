import React from 'react';
import Icon from '../atmos/Icon';
import Text from '../atmos/Text';
import './NavItem.css';

export default function NavItem({ icon, label, active = false, onClick }) {
  return (
    <div 
      className={`nav-item ${active ? 'nav-item-active' : ''}`} 
      onClick={onClick}
    >
      <Icon 
        name={icon} 
        size={18} 
        color={active ? '#6c5dd3' : '#a2a2ad'} 
        className="nav-item-icon" 
      />
      <Text 
        variant="body" 
        className={`nav-item-label ${active ? 'nav-item-label-active' : ''}`}
      >
        {label}
      </Text>
    </div>
  );
}
