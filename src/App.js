import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './Pages/Sidebar';
import Dashboard from './Pages/Dashboard';
import Marketplace from './Pages/Marketplace';
import Orders from './Pages/Orders ';
import Tracking from './Pages/Tracking';
import Customers from './Pages/Customers';
import Discounts from './Pages/Discounts';
import Ledger from './Pages/Ledger';
import Taxes from './Pages/Taxes';
import Settings from './Pages/Settings';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <Router>
      <div className={`${darkMode ? 'dark' : ''}`}>
        <div className="flex bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
          <Sidebar darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />
          <div className="flex-1 ml-[220px] p-6 transition-all duration-300">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/discounts" element={<Discounts />} />
              <Route path="/ledger" element={<Ledger />} />
              <Route path="/taxes" element={<Taxes />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
