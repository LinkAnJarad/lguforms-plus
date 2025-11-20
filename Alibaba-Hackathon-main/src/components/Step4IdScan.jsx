// Step4IdScan.jsx
import React from 'react';

const Step4IdScan = ({ handleScanBack, handleScanNext }) => {
    return (
        <div className="space-y-4">
            {/* Header */}
            <header className="text-center mb-4">
                <h1 className="text-xl font-bold text-gray-800 mb-1">ID Verification</h1>
                <p className="text-sm text-gray-600">Scan or enter your ID information</p>
            </header>
            {/* Progress Indicator */}
            <div className="mb-4">
                <div className="flex items-center justify-between relative">
                    {/* Progress line */}
                    <div className="absolute top-3 left-0 right-0 h-0.5 bg-gray-200 z-0"></div>
                    <div className="absolute top-3 left-0 w-3/4 h-0.5 bg-blue-600 z-10"></div>
                    {/* Steps */}
                    <div className="relative z-20 flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mb-1">
                            <i className="fas fa-id-card text-xs"></i>
                        </div>
                        <span className="text-[10px] font-medium text-gray-800">ID Scan</span>
                    </div>
                    <div className="relative z-20 flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-500 flex items-center justify-center mb-1">
                            <i className="fas fa-camera text-xs"></i>
                        </div>
                        <span className="text-[10px] font-medium text-gray-500">Face Verification</span>
                    </div>
                    <div className="relative z-20 flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-500 flex items-center justify-center mb-1">
                            <i className="fas fa-check text-xs"></i>
                        </div>
                        <span className="text-[10px] font-medium text-gray-500">Approval</span>
                    </div>
                </div>
            </div>
            {/* Main Content */}
            <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="space-y-4">
                    {/* ID Scan Instructions */}
                    <div>
                        <h2 className="font-bold text-gray-800 mb-2">Scan Your ID</h2>
                        <p className="text-xs text-gray-600 mb-3">
                            Please scan the front and back of your government-issued ID. Make sure the image is clear and all corners are visible.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-start">
                                <i className="fas fa-lightbulb text-yellow-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">Ensure good lighting and no glare on the ID</p>
                            </div>
                            <div className="flex items-start">
                                <i className="fas fa-mobile-alt text-blue-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">Hold your ID steady within the frame</p>
                            </div>
                            <div className="flex items-start">
                                <i className="fas fa-eye text-green-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">Make sure all text and the photo are clearly visible</p>
                            </div>
                        </div>
                        {/* Scan Buttons */}
                        <div className="mt-4 space-y-2">
                            <button className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center text-sm">
                                <i className="fas fa-camera mr-1 text-xs"></i>
                                Scan Front of ID
                            </button>
                            <button className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center text-sm">
                                <i className="fas fa-camera mr-1 text-xs"></i>
                                Scan Back of ID
                            </button>
                        </div>
                    </div>
                    {/* Manual Entry Form */}
                    <div>
                        <h2 className="font-bold text-gray-800 mb-2">Or Enter Manually</h2>
                        <p className="text-xs text-gray-600 mb-3">
                            If you prefer, you can enter your ID information manually.
                        </p>
                        <div className="space-y-2">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">ID Type</label>
                                <select
                                    className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                >
                                    <option value="">Select ID Type</option>
                                    <option value="passport">Passport</option>
                                    <option value="driver-license">Driver's License</option>
                                    <option value="national-id">National ID Card</option>
                                    <option value="residence-permit">Residence Permit</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">ID Number</label>
                                <input
                                    type="text"
                                    placeholder="Enter ID number"
                                    className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Issue Date</label>
                                    <input
                                        type="date"
                                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Date</label>
                                    <input
                                        type="date"
                                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Navigation Buttons */}
                <div className="flex justify-between mt-4 pt-3 border-t border-gray-200">
                    <button
                        onClick={handleScanBack}
                        className="px-4 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors text-sm"
                    >
                        <i className="fas fa-arrow-left mr-1 text-xs"></i>
                        Back
                    </button>
                    <button
                        onClick={handleScanNext}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-md font-medium hover:opacity-90 transition-opacity text-sm"
                    >
                        Next Step
                        <i className="fas fa-arrow-right ml-1 text-xs"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step4IdScan;