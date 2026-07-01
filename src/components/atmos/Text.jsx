import React from 'react';
import './Text.css';

export default function Text({ variant = 'body', children, className = '' }) {
  return (
    <p className={`text-atom text-${variant} ${className}`}>
      {children}
    </p>
  );
}
