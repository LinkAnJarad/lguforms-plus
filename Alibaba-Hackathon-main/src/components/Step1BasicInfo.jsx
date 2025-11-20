// Step1BasicInfo.jsx
import React from 'react';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const Step1BasicInfo = ({
    formData,
    showPassword,
    showConfirmPassword,
    passwordErrors,
    handleInputChange,
    handlePasswordChange,
    handleConfirmPasswordChange,
    setShowPassword,
    setShowConfirmPassword,
    handleNextStep1
}) => {
    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                        First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
                        placeholder="First Name"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
                        placeholder="Last Name"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Middle Name{" "}
                    {formData.hasMiddleName && (
                        <span className="text-red-500">*</span>
                    )}
                </label>
                <input
                    type="text"
                    name="middleName"
                    value={formData.middleName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                    placeholder="Middle name"
                />
            </div>

            <div className="flex items-center space-x-2 mt-2">
                <input
                    type="checkbox"
                    name="noMiddleName"
                    checked={!formData.hasMiddleName}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                />
                <label className="text-sm text-gray-700 cursor-pointer">
                    I don’t have a middle name
                </label>
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
                    placeholder="09XXXXXXXXX"
                />
                <p className="text-xs text-gray-500 mt-1">Format: 09XXXXXXXXX</p>
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                </label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm"
                    placeholder="Enter Email Address"
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handlePasswordChange}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm pr-10"
                        placeholder="Enter Password"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                        {showPassword ? (
                            <EyeIcon className="h-5 w-5 text-gray-500" />
                        ) : (
                            <EyeSlashIcon className="h-5 w-5 text-gray-500" />
                        )}
                    </button>
                </div>
                {passwordErrors.length > 0 && (
                    <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-xs font-semibold text-red-800 mb-1">Requirements:</p>
                        <ul className="text-xs text-red-700 space-y-0.5">
                            {passwordErrors.map((error, index) => (
                                <li key={index}>• {error}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Retype Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                    <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleConfirmPasswordChange}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm pr-10"
                        placeholder="Re-enter Password"
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                        {showConfirmPassword ? (
                            <EyeIcon className="h-5 w-5 text-gray-500" />
                        ) : (
                            <EyeSlashIcon className="h-5 w-5 text-gray-500" />
                        )}
                    </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-red-600 mt-1">Passwords do not match</p>
                )}
            </div>

            <button
                onClick={handleNextStep1}
                className="w-full text-white py-3 px-4 rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 font-semibold transition-all shadow-md mt-2"
                style={{ backgroundColor: '#1e40af' }}
            >
                Next
            </button>
        </div>
    );
};

export default Step1BasicInfo;