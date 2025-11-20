import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SignupForm from './components/SignupForm';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);

    // Check if user is already logged in (from localStorage)
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('sessionToken');

        if (storedUser && storedToken) {
            setCurrentUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
    }, []);

    const handleSignupComplete = () => {
        // Instead of redirecting to login, we'll simulate auto-login
        // In a real app, you would get user data from the signup response
        setIsAuthenticated(true);
        // We don't have user data here, so we'll just redirect to dashboard
        // The actual user data would come from the signup response
        window.location.href = '/dashboard';
    };

    const handleLogin = (email, password) => {
        // Get user data from localStorage (set by LoginForm)
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setCurrentUser(userData);
            setIsAuthenticated(true);
            alert(`Welcome back, ${userData.firstName} ${userData.lastName}!`);
        } else {
            setIsAuthenticated(true);
            setCurrentUser({ email });
            alert(`Welcome back, ${email}!`);
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentUser(null);
        // Clear localStorage
        localStorage.removeItem('user');
        localStorage.removeItem('sessionToken');
        // Redirect to login page
        window.location.href = '/login';
    };

    if (isAuthenticated) {
        return (
            <Routes>
                <Route path="/dashboard" element={<Dashboard user={currentUser} onLogout={handleLogout} />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        );
    }

    return (
        <Routes>
            <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
            <Route path="/signup" element={<SignupForm onSignupComplete={handleSignupComplete} />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}

export default App;