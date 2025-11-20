import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Plus, Grid, LogOut, User, FileText, Clock, CheckCircle } from 'lucide-react';

const Dashboard = ({ user, onLogout }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeView, setActiveView] = useState('dashboard');
    const [searchQuery, setSearchQuery] = useState('');
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        // Use the user data passed from App component, or fallback to localStorage
        if (user) {
            setUserData(user);
        } else {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUserData(JSON.parse(storedUser));
            } else {
                // Simulate fetching user data
                setUserData({
                    userId: 1,
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john.doe@example.com',
                    role: 'RESIDENT',
                    avatar: null
                });
            }
        }
    }, [user]);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to sign out?')) {
            // Call the parent logout function
            if (onLogout) {
                onLogout();
            }
            // Clear user data
            setUserData(null);
            // Redirect to login page
            window.location.href = '/login';
        }
    };

    const stats = [
        { label: 'Total Requests', value: '1', icon: FileText, color: 'bg-blue-50 text-blue-600' },
        { label: 'Pending', value: '1', icon: Clock, color: 'bg-yellow-50 text-yellow-600' },
        { label: 'Ready to Pickup', value: '0', icon: CheckCircle, color: 'bg-green-50 text-green-600' }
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
            <div className="min-h-screen flex items-center justify-center bg-blue-700/20">
                <div className="text-center">
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-blue-700/20">
            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 h-full bg-blue-800 text-white w-64 transform transition-transform duration-300 ease-in-out z-50 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
                <div className="p-6">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                            <span className="text-blue-800 font-bold text-xl">B</span>
                        </div>
                        <h1 className="text-xl font-bold">BarangayConnect</h1>
                    </div>

                    {/* User Profile */}
                    <div className="bg-blue-700 rounded-lg p-4 mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="font-semibold">{userData.firstName} {userData.lastName}</p>
                                <p className="text-xs text-blue-200">{userData.role}</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveView('dashboard')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeView === 'dashboard' ? 'bg-blue-700' : 'hover:bg-blue-700/50'}`}
                        >
                            <Grid className="w-5 h-5" />
                            <span>My Dashboard</span>
                        </button>
                        <button
                            onClick={() => setActiveView('new-request')}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeView === 'new-request' ? 'bg-blue-700' : 'hover:bg-blue-700/50'}`}
                        >
                            <Plus className="w-5 h-5" />
                            <span>New Request</span>
                        </button>
                    </nav>

                    {/* Bottom Actions */}
                    <div className="absolute bottom-6 left-6 right-6 space-y-2">
                        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-blue-700/50 transition-colors">
                            <User className="w-5 h-5" />
                            <span>Switch User (Demo)</span>
                        </button>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-600 transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Mobile Menu Button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-800 text-white rounded-lg"
            >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden fixed inset-0 bg-black/50 z-40"
                />
            )}

            {/* Main Content */}
            <main className="lg:ml-64 p-6">
                {activeView === 'dashboard' && (
                    <>
                        {/* Welcome Banner */}
                        <div className="bg-blue-600 text-white rounded-lg p-8 mb-6 shadow-lg">
                            <h1 className="text-3xl font-bold mb-2">Maayong Adlaw, {userData.firstName} {userData.lastName}!</h1>
                            <p className="text-blue-100">Welcome to the Barangay Online Portal. Request your documents easily and track their status in real-time.</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="bg-white rounded-lg shadow p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                                            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                        </div>
                                        <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Requests Section */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Your Requests</h2>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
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
                                                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
                                                        {request.status}
                                                    </span>
                                                </div>
                                                <p className="text-gray-600 mb-1">
                                                    <span className="font-medium">Purpose:</span> {request.purpose}
                                                </p>
                                                <p className="text-gray-500 text-sm">Requested on {request.requestedOn}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {activeView === 'new-request' && (
                    <div className="max-w-3xl mx-auto">
                        <div className="bg-white rounded-lg shadow p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Request</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Document Type</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                                        <option>Barangay Clearance</option>
                                        <option>Certificate of Residency</option>
                                        <option>Certificate of Indigency</option>
                                        <option>Business Permit</option>
                                    </select>
                                    <p className="text-sm text-gray-500 mt-1">Standard processing fee applies (₱50.00).</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Purpose of Request</label>
                                    <textarea
                                        placeholder="E.g., Requirement for Job Application at ABC Corp..."
                                        rows={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                                    />
                                </div>

                                <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2">
                                    <Plus className="w-5 h-5" />
                                    <span>Submit Request</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;


// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import DashboardImage from '../images/Dashboard.png';

// const Dashboard = () => {
//     const navigate = useNavigate();
//     const [userData, setUserData] = useState(null);

//     useEffect(() => {
//         // Get user data from localStorage
//         const storedUser = localStorage.getItem('user');
//         if (!storedUser) {
//             // If no user data, redirect to login
//             navigate('/login');
//         } else {
//             setUserData(JSON.parse(storedUser));
//         }
//     }, [navigate]);

//     const handleLogout = () => {
//         // Clear user data from localStorage
//         localStorage.removeItem('user');
//         localStorage.removeItem('sessionToken');
//         // Redirect to login
//         navigate('/login');
//     };

//     if (!userData) {
//         return (
//             <div className="min-h-screen flex items-center justify-center">
//                 <div className="text-center">
//                     <p className="text-gray-600">Loading...</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gray-50">
//             {/* Navigation Bar */}
//             <nav className="bg-white shadow-sm border-b border-gray-200">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                     <div className="flex justify-between items-center h-16">
//                         <div className="flex items-center">
//                             <img
//                                 src={DashboardImage}
//                                 alt="Logo"
//                                 className="h-10 w-10 object-contain"
//                             />
//                             <span className="ml-3 text-xl font-bold text-gray-900">
//                                 Barangay eKYC
//                             </span>
//                         </div>
//                         <div className="flex items-center space-x-4">
//                             <span className="text-sm text-gray-600">
//                                 Welcome, {userData.firstName}!
//                             </span>
//                             <button
//                                 onClick={handleLogout}
//                                 className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
//                             >
//                                 Logout
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </nav>

//             {/* Main Content */}
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//                 {/* Welcome Section */}
//                 <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//                     <h1 className="text-2xl font-bold text-gray-900 mb-2">
//                         Welcome to Your Dashboard
//                     </h1>
//                     <p className="text-gray-600">
//                         Your Barangay services, simplified and accessible.
//                     </p>
//                 </div>

//                 {/* User Information Card */}
//                 <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//                     <h2 className="text-xl font-bold text-gray-900 mb-4">
//                         Your Information
//                     </h2>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-500">Full Name</label>
//                             <p className="mt-1 text-gray-900">
//                                 {userData.firstName} {userData.middleName || ''} {userData.lastName}
//                             </p>
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-500">Email</label>
//                             <p className="mt-1 text-gray-900">{userData.email}</p>
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-500">Phone</label>
//                             <p className="mt-1 text-gray-900">{userData.phone}</p>
//                         </div>
//                         <div>
//                             <label className="block text-sm font-medium text-gray-500">Status</label>
//                             <p className="mt-1">
//                                 <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${userData.status === 'verified'
//                                     ? 'bg-green-100 text-green-800'
//                                     : userData.status === 'pending'
//                                         ? 'bg-yellow-100 text-yellow-800'
//                                         : 'bg-red-100 text-red-800'
//                                     }`}>
//                                     {userData.status.toUpperCase()}
//                                 </span>
//                             </p>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Services Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     {/* Service Card 1 */}
//                     <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
//                         <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
//                             <i className="fas fa-file-alt text-blue-600 text-xl"></i>
//                         </div>
//                         <h3 className="text-lg font-bold text-gray-900 mb-2">
//                             Document Requests
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                             Request barangay certificates and clearances online
//                         </p>
//                     </div>

//                     {/* Service Card 2 */}
//                     <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
//                         <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
//                             <i className="fas fa-calendar-check text-green-600 text-xl"></i>
//                         </div>
//                         <h3 className="text-lg font-bold text-gray-900 mb-2">
//                             Appointments
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                             Schedule appointments with barangay officials
//                         </p>
//                     </div>

//                     {/* Service Card 3 */}
//                     <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
//                         <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
//                             <i className="fas fa-bell text-purple-600 text-xl"></i>
//                         </div>
//                         <h3 className="text-lg font-bold text-gray-900 mb-2">
//                             Announcements
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                             Stay updated with barangay news and announcements
//                         </p>
//                     </div>

//                     {/* Service Card 4 */}
//                     <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
//                         <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
//                             <i className="fas fa-comment-alt text-yellow-600 text-xl"></i>
//                         </div>
//                         <h3 className="text-lg font-bold text-gray-900 mb-2">
//                             Complaints
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                             Submit and track your complaints and concerns
//                         </p>
//                     </div>

//                     {/* Service Card 5 */}
//                     <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
//                         <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
//                             <i className="fas fa-exclamation-triangle text-red-600 text-xl"></i>
//                         </div>
//                         <h3 className="text-lg font-bold text-gray-900 mb-2">
//                             Emergency
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                             Quick access to emergency contacts and services
//                         </p>
//                     </div>

//                     {/* Service Card 6 */}
//                     <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
//                         <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
//                             <i className="fas fa-user-circle text-indigo-600 text-xl"></i>
//                         </div>
//                         <h3 className="text-lg font-bold text-gray-900 mb-2">
//                             Profile
//                         </h3>
//                         <p className="text-gray-600 text-sm">
//                             Update your personal information and settings
//                         </p>
//                     </div>
//                 </div>

//                 {/* Verification Status Alert */}
//                 {userData.status === 'pending' && (
//                     <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
//                         <div className="flex">
//                             <div className="flex-shrink-0">
//                                 <i className="fas fa-exclamation-circle text-yellow-400"></i>
//                             </div>
//                             <div className="ml-3">
//                                 <p className="text-sm text-yellow-700">
//                                     Your account is pending verification. Some services may be limited until verification is complete.
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Dashboard;
