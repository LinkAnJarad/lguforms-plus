import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../lib/AuthContext';

interface UserData {
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    avatar: string | null;
}

const Dashboard: React.FC = () => {
    const { role } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [userData, setUserData] = useState<UserData | null>(null);

    useEffect(() => {
        // Simulate fetching user data based on role
        if (role) {
            setUserData({
                userId: 1,
                firstName: role === 'admin' ? 'Admin' : 'John',
                lastName: role === 'admin' ? 'User' : 'Doe',
                email: role === 'admin' ? 'admin@example.com' : 'john.doe@example.com',
                role: role.toUpperCase(),
                avatar: null
            });
        }
    }, [role]);

    const stats = [
        { label: 'Total Requests', value: '1' },
        { label: 'Pending', value: '1' },
        { label: 'Ready to Pickup', value: '0' }
    ];

    const requests = [
        {
            id: 1,
            type: 'Barangay Clearance',
            status: 'Pending',
            purpose: 'Employment Application',
            requestedOn: '2023-10-25'
        }
    ];

    if (!userData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50/50">
            {/* Welcome Banner */}
            <div className="bg-blue-600 text-white rounded-lg p-8 mb-6 shadow-lg">
                <h1 className="text-3xl font-bold mb-2">Maayong Adlaw, {userData.firstName} {userData.lastName}!</h1>
                <p className="text-blue-100">Welcome to the Barangay Online Portal. Request your documents easily and track their status in real-time.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-lg shadow p-6">
                        <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Requests Section */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Your Requests</h2>
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search requests..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Requests List */}
                <div className="space-y-4">
                    {requests.map((request) => (
                        <div key={request.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">{request.type}</h3>
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                            request.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                                            request.status === 'Ready to Pickup' ? 'bg-green-100 text-green-800' : 
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {request.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600">Purpose: {request.purpose}</p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Requested on: {request.requestedOn}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
