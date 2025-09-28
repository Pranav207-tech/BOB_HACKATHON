
import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldCheckIcon, HomeIcon, BeakerIcon, BellAlertIcon, DocumentTextIcon, Cog6ToothIcon, ArrowLeftOnRectangleIcon } from '@heroicons/react/24/outline';

interface SidebarProps {
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Stress Test', href: '/stress-test', icon: BeakerIcon },
  { name: 'NPA Monitor', href: '/npa-monitor', icon: BellAlertIcon },
  { name: 'Smart Audit', href: '/smart-audit', icon: DocumentTextIcon },
  { name: 'Reports', href: '/reports', icon: DocumentTextIcon },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  return (
    <div className="w-64 bg-primary text-white flex flex-col">
      <div className="flex items-center justify-center h-20 border-b border-primary-dark">
        <ShieldCheckIcon className="h-8 w-8 mr-2 text-secondary" />
        <h1 className="text-xl font-bold">BankShield 360</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                isActive ? 'bg-primary-dark text-white' : 'text-gray-300 hover:bg-primary-dark hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5 mr-3" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-6 border-t border-primary-dark">
        <button
            onClick={onLogout}
            className="w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg text-gray-300 hover:bg-primary-dark hover:text-white">
            <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
            Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
