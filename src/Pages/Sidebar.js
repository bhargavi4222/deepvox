import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome, FiShoppingCart, FiClipboard, FiMapPin, FiUsers,
  FiTag, FiBook, FiDollarSign, FiSettings, FiGlobe, FiMoon
} from 'react-icons/fi';

const Sidebar = ({ onToggleDarkMode, darkMode }) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <FiHome /> },
    { label: 'Marketplace', path: '/marketplace', icon: <FiShoppingCart /> },
    { label: 'Orders', path: '/orders', icon: <FiClipboard /> },
    { label: 'Tracking', path: '/tracking', icon: <FiMapPin /> },
    { label: 'Customers', path: '/customers', icon: <FiUsers /> },
    { label: 'Discounts', path: '/discounts', icon: <FiTag /> },
    { section: 'Payments' },
    { label: 'Ledger', path: '/ledger', icon: <FiBook /> },
    { label: 'Taxes', path: '/taxes', icon: <FiDollarSign /> },
    { section: 'System' },
    { label: 'Settings', path: '/settings', icon: <FiSettings /> },
    { label: 'Dark Mode', icon: <FiMoon />, toggle: true },
  ];

  return (
    <div
      className={`h-screen bg-gray-200 dark:bg-gray-900 transition-all duration-300 ease-in-out 
    ${collapsed ? 'w-[60px]' : 'w-[220px]'} fixed top-0 left-0 overflow-hidden pt-5`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-6">
        {!collapsed && (
          <h1 className="flex items-center text-lg font-bold text-gray-800 dark:text-gray-100 select-none px-[12px]">
            <FiGlobe className="mr-2" />
            WEB
          </h1>
        )}

        <button
          onClick={toggleSidebar}
          className="w-[30px] h-[30px] rounded-full bg-gray-400 text-white text-sm flex items-center justify-center shadow-md"
        >
          {collapsed ? '➤' : '⬅'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-2">
        <ul className="flex flex-col gap-1 px-2">
          {navItems.map((item, idx) => {
            if (item.section) {
              return !collapsed && (
                <li key={`section-${item.section}`} className="mt-4 mb-1 px-4 text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">
                  {item.section}
                </li>
              );
            }

            if (item.toggle) {
              return (
                <li key="darkmode-toggle">
                  <div
                    className={`flex items-center gap-3 px-4 py-2 rounded cursor-pointer transition text-gray-800 hover:bg-blue-100 dark:text-gray-300 dark:hover:bg-blue-800`}
                    onClick={onToggleDarkMode}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {!collapsed && (
                      <div className="flex items-center gap-2 w-full">
                        <span>Dark Mode</span>
                        <input  className="relative top-[2px]" type="checkbox" checked={darkMode} readOnly  />
                      </div>
                    )}
                  </div>
                </li>
              );
            }
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2 rounded transition ${isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-800 hover:bg-blue-100 dark:text-gray-300 dark:hover:bg-blue-800'
                    }`
                  }
                >
                  <span className="text-lg flex-shrink-0">{item.icon}</span>
                  {!collapsed && item.label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
