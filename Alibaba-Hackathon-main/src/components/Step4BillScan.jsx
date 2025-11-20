// Step4BillScan.jsx
import React from 'react';

const Step4BillScan = ({ handleScanBack, handleScanNext }) => {
    return (
        <div className="space-y-4">
            {/* Header */}
            <header className="text-center mb-4">
                <h1 className="text-xl font-bold text-gray-800 mb-1">Document Verification</h1>
                <p className="text-sm text-gray-600">Upload your proof of residency documents</p>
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
                            <i className="fas fa-file-invoice text-xs"></i>
                        </div>
                        <span className="text-[10px] font-medium text-gray-800">Document Scan</span>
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
                    {/* Document Scan Instructions */}
                    <div>
                        <h2 className="font-bold text-gray-800 mb-2">Upload Documents</h2>
                        <p className="text-xs text-gray-600 mb-3">
                            Please upload clear images of your proof of residency documents. Supported formats: PDF, JPG, PNG.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-start">
                                <i className="fas fa-file-alt text-blue-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">Utility bills (electricity, gas, water, internet)</p>
                            </div>
                            <div className="flex items-start">
                                <i className="fas fa-file-invoice-dollar text-green-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">Bank statements (within last 3 months)</p>
                            </div>
                            <div className="flex items-start">
                                <i className="fas fa-home text-purple-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">Lease agreements or mortgage statements</p>
                            </div>
                        </div>
                        {/* Upload Areas */}
                        <div className="mt-4 space-y-3">
                            <div className="border border-dashed border-gray-300 rounded-md p-4 text-center hover:border-blue-400 transition-colors">
                                <i className="fas fa-file-upload text-xl text-gray-400 mb-2"></i>
                                <p className="text-xs text-gray-700 font-medium mb-0.5">Proof of Residency</p>
                                <p className="text-[10px] text-gray-500 mb-2">Utility bill, bank statement, etc.</p>
                                <button className="px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors">
                                    Upload Document
                                </button>
                            </div>
                            <div className="border border-dashed border-gray-300 rounded-md p-4 text-center hover:border-blue-400 transition-colors">
                                <i className="fas fa-plus-circle text-xl text-gray-400 mb-2"></i>
                                <p className="text-xs text-gray-700 font-medium mb-0.5">Additional Document</p>
                                <p className="text-[10px] text-gray-500 mb-2">Any other supporting document</p>
                                <button className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded text-xs font-medium hover:bg-gray-300 transition-colors">
                                    Upload Document
                                </button>
                            </div>
                        </div>
                    </div>
                    {/* Manual Entry Form */}
                    <div>
                        <h2 className="font-bold text-gray-800 mb-2">Document Details</h2>
                        <p className="text-xs text-gray-600 mb-3">
                            Provide details about the documents you're uploading.
                        </p>
                        <div className="space-y-2">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Document Type</label>
                                <select
                                    className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                >
                                    <option value="">Select Document Type</option>
                                    <option value="utility-bill">Utility Bill</option>
                                    <option value="bank-statement">Bank Statement</option>
                                    <option value="lease-agreement">Lease Agreement</option>
                                    <option value="mortgage-statement">Mortgage Statement</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Provider/Issuer</label>
                                <input
                                    type="text"
                                    placeholder="e.g., Meralco, Bank of Philippines"
                                    className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Billing Period</label>
                                <input
                                    type="text"
                                    placeholder="e.g., January 2023"
                                    className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Account Number (Last 4 digits)</label>
                                <input
                                    type="text"
                                    placeholder="XXXX"
                                    className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                                />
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

export default Step4BillScan;