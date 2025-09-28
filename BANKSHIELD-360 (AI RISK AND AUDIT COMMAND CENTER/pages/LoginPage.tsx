
import React, { useState } from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isSigningUp, setIsSigningUp] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const getUsers = () => {
    const users = localStorage.getItem('bankShieldUsers');
    return users ? JSON.parse(users) : [];
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getUsers();
    const userExists = users.find((user: any) => user.email === email);

    if (userExists) {
      setError('An account with this email already exists.');
      return;
    }
    
    const newUser = { name, email, password, role: 'Risk Analyst' }; // Default role
    users.push(newUser);
    localStorage.setItem('bankShieldUsers', JSON.stringify(users));

    // Automatically log in after sign up
    onLogin({ name, email, role: 'Risk Analyst' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const users = getUsers();
    const foundUser = users.find((user: any) => user.email === email && user.password === password);

    if (foundUser) {
      onLogin({ name: foundUser.name, email: foundUser.email, role: foundUser.role });
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  const toggleForm = () => {
      setIsSigningUp(!isSigningUp);
      setError('');
      setName('');
      setEmail('');
      setPassword('');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex items-center justify-center text-primary">
            <ShieldCheckIcon className="h-12 w-auto text-secondary" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            BankShield 360
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {isSigningUp ? 'Create a new account' : 'AI Risk & Audit Command Center'}
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={isSigningUp ? handleSignUp : handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            {isSigningUp && (
              <div>
                <label htmlFor="name" className="sr-only">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary-light focus:border-primary-light sm:text-sm"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={`appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 ${isSigningUp ? '' : 'rounded-t-md'} focus:outline-none focus:ring-primary-light focus:border-primary-light sm:text-sm`}
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary-light focus:border-primary-light sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="text-sm text-center text-danger">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light"
            >
              {isSigningUp ? 'Sign Up' : 'Sign In'}
            </button>
          </div>
        </form>
        <div className="text-sm text-center">
            <button onClick={toggleForm} className="font-medium text-primary hover:text-primary-dark">
                {isSigningUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
