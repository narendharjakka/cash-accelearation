import React from 'react';
import './Heading.css';

export default function Heading({ level = 1, children, className = '' }) {
  const Tag = `h${level}`;
  return (
    <Tag className={`heading-atom heading-l${level} ${className}`}>
      {children}
    </Tag>
  );
}
