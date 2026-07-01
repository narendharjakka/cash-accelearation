import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Sidebar from './components/organisms/Sidebar';
import TopBar from './components/organisms/TopBar';
import Greeting from './components/molecules/Greeting';
import Heading from './components/atmos/Heading';
import Text from './components/atmos/Text';
import DashboardLayout from './components/templates/DashboardLayout';
import Home from './pages/Home';
import CashAcceleration from './pages/CashAcceleration';

function MainLayout() {
  const location = useLocation();
  const activePage = location.pathname;


  const renderHeader = () => {
    if (activePage === '/' || activePage === '/home') {
      return <Greeting />;
    }
    return (
      <div className="cash-acceleration-header">
        <Heading level={1}>Cash acceleration</Heading>
        <Text variant="muted">Place to create new cash kicks to run your business</Text>
      </div>
    );
  };

  return (
    <DashboardLayout
      sidebar={<Sidebar />}
      topbar={<TopBar>{renderHeader()}</TopBar>}
    >
      
      <div className="fade-in-content" key={activePage}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/cash" element={<CashAcceleration />} />
          <Route path="/cash-acceleration" element={<CashAcceleration />} />
        </Routes>
      </div>
    </DashboardLayout>
  );
}

function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

export default App;
