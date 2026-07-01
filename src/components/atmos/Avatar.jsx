import React from 'react';
import Icon from './Icon';
import './Avatar.css';

export default function Avatar({ src, alt = "User profile", className = "" }) {
  // If no image is provided, we can use a premium placeholder initials bubble
  const defaultAvatar = (
    <div className="avatar-placeholder">
      <span>NJ</span>
    </div>
  );

  return (
    <div className={`avatar-container ${className}`}>
      {src ? (
        <img className="avatar-image" src={src} alt={alt} />
      ) : (
        defaultAvatar
      )}
      <Icon name="chevron" size={14} color="#a2a2ad" className="avatar-chevron" />
    </div>
  );
}
