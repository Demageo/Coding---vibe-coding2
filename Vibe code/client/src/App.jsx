import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import './index.css';
import './layout.css';

import Dashboard from './pages/Dashboard';
import SmartPantry from './pages/SmartPantry';
import MealPlan from './pages/MealPlan';
import AIChef from './pages/AIChef';

function Layout({ children }) {
  const location = useLocation();
  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/pantry': return 'Smart Pantry';
      case '/plan': return 'Meal Planner';
      case '/chef': return 'AI Chef';
      default: return 'BiteRight';
    }
  };

  return (
    <div className="app-container">
      <div className="layout-sidebar glass-panel">
        <div className="logo">
          <h2>BiteRight</h2>
        </div>
        <nav className="nav-menu">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Dashboard</NavLink>
          <NavLink to="/pantry" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Smart Pantry</NavLink>
          <NavLink to="/plan" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Meal Planner</NavLink>
          <NavLink to="/chef" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>AI Chef</NavLink>
        </nav>
      </div>

      <main className="layout-content">
        <header className="top-header glass-panel">
          <h1>{getPageTitle(location.pathname)}</h1>
          <div className="user-profile">
            <span className="user-avatar" title="Profile">👤</span>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pantry" element={<SmartPantry />} />
          <Route path="/plan" element={<MealPlan />} />
          <Route path="/chef" element={<AIChef />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
