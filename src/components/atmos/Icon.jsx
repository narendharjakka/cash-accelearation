import React from 'react';

export default function Icon({ name, size = 20, color = 'currentColor', className = '' }) {
  const icons = {
    seeder: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14.5C4 9.25329 8.25329 5 13.5 5C14.8807 5 16.1834 5.29415 17.3621 5.82422C17.7845 6.01422 18.0179 6.48624 17.886 6.92429L16.2045 12.5074C16.0354 13.0691 15.5222 13.456 14.9377 13.456H10.5C9.67157 13.456 9 14.1276 9 14.956V16.544C9 17.1285 9.38686 17.6417 9.94857 17.8109L15.5317 19.4924C15.9698 19.6242 16.4418 19.3908 16.6318 18.9684C17.1619 17.7898 17.456 16.4871 17.456 15.1065C17.456 9.85975 13.2027 5.60648 7.956 5.60648" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M4 6.5C4 5.11929 5.11929 4 6.5 4H7.5C8.88071 4 10 5.11929 10 6.5V7.5C10 8.88071 8.88071 10 7.5 10H6.5C5.11929 10 4 8.88071 4 7.5V6.5Z" fill="#6c5dd3"/>
        <path d="M4 14.5C4 11.4624 6.46243 9 9.5 9H11.5C12.8807 9 14 10.1193 14 11.5V17.5C14 19.433 12.433 21 10.5 21H9.5C6.46243 21 4 18.5376 4 14.5Z" fill="#8d7ef2" fillOpacity="0.8"/>
      </svg>
    ),
    home: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    acceleration: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
        <path d="M2 20h20" />
        <circle cx="18" cy="6" r="2" fill="none" stroke={color} strokeWidth="2" />
      </svg>
    ),
    watch: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
    chevron: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6" />
      </svg>
    ),
    info: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    )
  };

  return (
    <span className={`icon-wrapper ${className}`} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      {icons[name] || null}
    </span>
  );
}
