
import React from 'react';
import { useLocation } from 'react-router-dom';
import { UserCircleIcon } from '@heroicons/react/24/solid';
import { User } from '../types';

interface HeaderProps {
    user: User;
}

const getTitleFromPath = (path: string): string => {
    const cleanedPath = path.split('/')[1] || 'dashboard';
    const title = cleanedPath.replace(/-/g, ' ');
    return title.charAt(0).toUpperCase() + title.slice(1);
};

const Header: React.FC<HeaderProps> = ({ user }) => {
    const location = useLocation();
    const title = getTitleFromPath(location.pathname);

  return (
    <header className="bg-surface shadow-sm h-20 flex items-center justify-between px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-on-surface">{title}</h1>
      <div className="flex items-center space-x-4">
        <div className="text-right">
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-xs text-gray-500">{user.role}</p>
        </div>
        <UserCircleIcon className="h-10 w-10 text-gray-400" />
      </div>
    </header>
  );
};

export default Header;
