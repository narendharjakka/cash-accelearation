import React from 'react';
import './DashboardLayout.css';

export default function DashboardLayout({ sidebar, topbar, children }) {
  return (
    <div className="dashboard-layout-template">
      {sidebar}
      <div className="dashboard-main-content">
        {topbar}
        <main className="dashboard-page-view">
          {children}
        </main>
      </div>
    </div>
  );
}
