import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

interface AdminData {
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    avatar: string | null;
}

const AdminReview: React.FC = () => {
    const { role } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [adminData, setAdminData] = useState<AdminData | null>(null);

    useEffect(() => {
        // Simulate fetching user data based on role
        if (role === 'admin') {
            setAdminData({
                userId: 2,
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@example.com',
                role: 'ADMIN',
                avatar: null
            });
        }
    }, [role]);

    const submissions = [
        {
            id: 1,
            name: 'John Doe',
            type: 'Barangay Clearance',
            status: 'Pending',
            submittedOn: '2023-10-25'
        },
        {
            id: 2,
            name: 'Jane Smith',
            type: 'Business Permit',
            status: 'Pending',
            submittedOn: '2023-10-24'
        }
    ];

    if (!adminData) {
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
                <h1 className="text-3xl font-bold mb-2">Admin Review Dashboard</h1>
                <p className="text-blue-100">Review and process pending submissions.</p>
            </div>

            {/* Submissions Section */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Pending Submissions</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search submissions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Submissions List */}
                <div className="space-y-4">
                    {submissions.map((submission) => (
                        <div key={submission.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">{submission.name}</h3>
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800`}>
                                            {submission.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600">Type: {submission.type}</p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Submitted on: {submission.submittedOn}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminReview;

