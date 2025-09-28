
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { UserCircleIcon, Cog8ToothIcon } from '@heroicons/react/24/outline';

interface SettingsProps {
    user: User;
    onUserUpdate: (user: User) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUserUpdate }) => {
    const [name, setName] = useState(user.name);
    const [role, setRole] = useState(user.role);

    const [thresholds, setThresholds] = useState({
        medium: 40,
        high: 70,
    });
    
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        const storedSettings = localStorage.getItem('bankShieldSettings');
        if (storedSettings) {
            setThresholds(JSON.parse(storedSettings).riskThresholds);
        }
    }, []);

    const handleThresholdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setThresholds({
            ...thresholds,
            [e.target.name]: Number(e.target.value)
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Update user profile
        onUserUpdate({ ...user, name, role });

        // Update risk thresholds in localStorage
        const newSettings = { riskThresholds: thresholds };
        localStorage.setItem('bankShieldSettings', JSON.stringify(newSettings));
        
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000); // Hide message after 3 seconds
    };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
        <div className="bg-surface rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-on-surface">Settings</h2>
            <p className="mt-1 text-gray-500">Manage your profile and application configurations.</p>
        </div>

        {/* User Profile Settings */}
        <div className="bg-surface rounded-lg shadow-md">
            <div className="p-6 border-b">
                <h3 className="text-lg font-semibold flex items-center"><UserCircleIcon className="h-6 w-6 mr-2 text-primary" /> User Profile</h3>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                </div>
                 <div>
                    <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
                    <input type="text" id="role" value={role} onChange={(e) => setRole(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" id="email" value={user.email} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm text-gray-500"/>
                </div>
            </div>
        </div>

        {/* Risk Threshold Settings */}
        <div className="bg-surface rounded-lg shadow-md">
            <div className="p-6 border-b">
                <h3 className="text-lg font-semibold flex items-center"><Cog8ToothIcon className="h-6 w-6 mr-2 text-primary" /> Risk Thresholds</h3>
                <p className="text-sm text-gray-500 mt-1">Define the score boundaries for risk levels in the Stress Test Simulator.</p>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="medium" className="block text-sm font-medium text-gray-700">Medium Risk Threshold</label>
                    <input type="number" name="medium" id="medium" value={thresholds.medium} onChange={handleThresholdChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                    <p className="text-xs text-gray-500 mt-1">Risk score above this value is considered 'Medium'.</p>
                </div>
                <div>
                    <label htmlFor="high" className="block text-sm font-medium text-gray-700">High Risk Threshold</label>
                    <input type="number" name="high" id="high" value={thresholds.high} onChange={handleThresholdChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                    <p className="text-xs text-gray-500 mt-1">Risk score above this value is considered 'High'.</p>
                </div>
            </div>
        </div>

        <div className="flex justify-end items-center">
             {showSuccess && <p className="text-sm text-success mr-4 transition-opacity duration-300">Settings saved successfully!</p>}
            <button
              type="submit"
              className="py-2 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light"
            >
              Save Changes
            </button>
        </div>
    </form>
  );
};

export default Settings;
