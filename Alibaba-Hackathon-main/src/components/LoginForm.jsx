import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import DashboardImage from '../images/Dashboard.png';

const LoginForm = ({ onLogin }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Use the correct API URL for XAMPP
            const apiUrl = 'http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/login.php';

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            });

            const result = await response.json();

            if (result.success) {
                // Store user data and session token in localStorage
                localStorage.setItem('user', JSON.stringify(result.user));
                localStorage.setItem('sessionToken', result.sessionToken);

                // Call parent onLogin function with both email and password
                onLogin(formData.email, formData.password);
            } else {
                alert("Login failed: " + result.message);
            }
        } catch (error) {
            console.error('Error during login:', error);
            alert("An error occurred during login. Please try again.");
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center px-4 bg-blue-700/20"
            style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}
        >

            <div className="max-w-sm w-full bg-white rounded-lg shadow-lg p-8 border border-gray-100">
                {/* Logo */}
                <div className="text-center mb-6">
                    <img
                        src={DashboardImage}
                        alt="Dashboard Logo"
                        className="mx-auto w-32 h-32 object-contain"
                    />
                </div>

                {/* Tagline */}
                <div className="-mt-8 mb-8 text-center italic">
                    <p className="text-sm text-gray-600" style={{ fontWeight: 600 }}>
                        <label className="cursor-default">
                            Your Barangay. Simplified.
                        </label>
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email.toUpperCase()}
                            onChange={handleInputChange}
                            className="login-input w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm text-gray-900"
                            style={{ backgroundColor: "#ffffff" }}
                            placeholder="Enter Email Address"
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="login-input w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm pr-10 text-gray-900"
                            style={{ backgroundColor: "#ffffff" }}
                            placeholder="Enter Password"
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-10 flex items-center"
                        >
                            {showPassword ? (
                                <EyeIcon className="h-5 w-5 text-gray-500" />
                            ) : (
                                <EyeSlashIcon className="h-5 w-5 text-gray-500" />
                            )}
                        </button>
                    </div>

                    {/* Links Row */}
                    <div className="flex justify-between text-sm">
                        <label className="text-blue-600 hover:text-blue-800 font-medium"></label>
                        <Link to="/forgot-password" className="mb-4 text-blue-600 hover:text-blue-800 font-medium italic">
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full text-white py-3 px-4 rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 font-semibold transition-all shadow-md"
                        style={{ backgroundColor: "#1e40af" }}
                    >
                        Login
                    </button>

                </form>

                {/* Footer Text */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-blue-600 hover:text-blue-800 font-semibold">
                            Sign up
                        </Link>
                    </p>
                </div>

                {/* Government Footer */}
                <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                    <p className="text-xs text-gray-500">
                        {/* A Service of the Philippine Government */}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;

// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
// import DashboardImage from '../images/Dashboard.png';

// const LoginForm = ({ onLogin }) => {
//     const [formData, setFormData] = useState({
//         email: '',
//         password: ''
//     });
//     const [showPassword, setShowPassword] = useState(false);

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         onLogin(formData.email);
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center px-4" style={{ fontFamily: 'Manrope', backgroundColor: '#e3f0f6' }}>

//             <div className="max-w-sm w-full bg-white rounded-2xl shadow-xl p-8">
//                 {/* Logo */}
//                 <div className="text-center mb-8">
//                     <img
//                         src={DashboardImage}
//                         alt="Dashboard Logo"
//                         className="mx-auto w-40 h-40 object-contain"
//                     />
//                 </div>

//                 {/* Tagline */}
//                 <div className="-mt-12 mb-12 text-center">
//                     <p className="text-xs text-black-400 italic" style={{ fontWeight: 700 }}>
//                         <label className="cursor-default">
//                             Your Barangay. Simplified.
//                         </label>
//                     </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     {/* Email Input */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontWeight: 700 }}>Email</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email.toUpperCase()}
//                             onChange={handleInputChange}
//                             className="login-input w-full px-4 py-3 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm text-black"
//                             style={{ backgroundColor: "#dff2fb" }}
//                             placeholder="Enter Email Address"
//                             required
//                         />
//                     </div>

//                     {/* Password Input */}
//                     <div className="relative">
//                         <label className="block text-sm font-medium text-gray-700 mb-1" style={{ fontWeight: 700 }}>Password</label>
//                         <input
//                             type={showPassword ? 'text' : 'password'}
//                             name="password"
//                             value={formData.password}
//                             onChange={handleInputChange}
//                             className="login-input w-full px-4 py-3 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm pr-10 text-black"
//                             style={{ backgroundColor: "#dff2fb" }}
//                             placeholder="Enter Password"
//                             required
//                         />

//                         <button
//                             type="button"
//                             onClick={() => setShowPassword(!showPassword)}
//                             className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                         >
//                             {showPassword ? (
//                                 <EyeSlashIcon className="h-5 w-5 text-gray-400" />
//                             ) : (
//                                 <EyeIcon className="h-5 w-5 text-gray-400" />
//                             )}
//                         </button>
//                     </div>

//                     {/* Links Row */}
//                     <div className="flex justify-between text-xs text-blue-400">
//                         <Link to="/forgot-password" className="hover:text-blue-600">
//                             Forgot Password?
//                         </Link>
//                         <Link to="/signup" className="hover:text-blue-600">
//                             Sign Up
//                         </Link>
//                     </div>

//                     {/* Login Button */}
//                     <button
//                         type="submit"
//                         className="w-full text-white py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-medium transition-colors"
//                         style={{ backgroundColor: "#50ade5", fontWeight: 600 }}
//                     >
//                         Login
//                     </button>

//                 </form>

//                 {/* Footer Text */}
//                 <div className="mt-8 text-center">
//                     <p className="text-xs text-blue-400">
//                         <Link to="/signup" className="hover:text-blue-600">
//                             Don't have an account? Sign up
//                         </Link>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default LoginForm;