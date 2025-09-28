
import React from 'react';

interface CardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, value, icon: Icon, color, children }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md p-6 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-3xl font-bold text-on-surface mt-1">{value}</p>
        </div>
        <div className={`rounded-full p-3 ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
};

export default Card;
