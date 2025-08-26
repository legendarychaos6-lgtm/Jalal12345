
import React from 'react';
import { User } from '../types';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="w-full max-w-lg bg-brand-secondary rounded-2xl shadow-2xl p-8 text-center space-y-6 animate-fade-in">
        <img 
            src={`https://i.pravatar.cc/150?u=${user.id}`} 
            alt="User Avatar"
            className="w-32 h-32 rounded-full mx-auto border-4 border-brand-accent shadow-lg"
        />
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome, {user.name}!</h1>
        <p className="text-gray-400 mt-2">{user.email}</p>
      </div>
      <div className="bg-gray-700 p-6 rounded-lg text-left space-y-4">
        <h2 className="text-xl font-semibold text-white">Session Details</h2>
        <p className="text-gray-300">This is a simulated dashboard. In a real MERN application, your session would be managed by the server using tokens or cookies.</p>
        <p className="text-gray-300">All user data, including hashed passwords, would be securely stored in a MongoDB database.</p>
      </div>
      <button 
        onClick={onLogout} 
        className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 rounded-lg font-medium text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-secondary focus:ring-red-500"
      >
        Log Out
      </button>
    </div>
  );
};

export default Dashboard;
