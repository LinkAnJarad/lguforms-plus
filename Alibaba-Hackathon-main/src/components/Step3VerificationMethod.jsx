// Step3VerificationMethod.jsx
import React from 'react';

const Step3VerificationMethod = ({ handleVerificationTypeSelect, handleBack }) => {
    return (
        <div className="space-y-6">
            {/* Verification Options */}
            <div>
                <div className="space-y-4">
                    {/* ID Verification Option */}
                    <div
                        className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
                        onClick={() => handleVerificationTypeSelect('id-scan')}
                    >
                        <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fas fa-id-card text-blue-600 text-xl"></i>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">ID Verification</h3>
                        <p className="text-gray-600 mb-3">Scan your government-issued ID and complete face verification</p>
                        <ul className="text-left text-gray-600 space-y-1 mb-4 text-sm">
                            <li className="flex items-center">
                                <i className="fas fa-check-circle text-green-500 mr-2 text-xs"></i>
                                <span>Scan your government-issued ID</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-check-circle text-green-500 mr-2 text-xs"></i>
                                <span>Face verification for biometric confirmation</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-check-circle text-green-500 mr-2 text-xs"></i>
                                <span>Fastest verification process</span>
                            </li>
                        </ul>
                        <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg font-bold hover:opacity-90 transition-opacity text-sm">
                            Select ID Verification
                        </button>
                    </div>
                    {/* Document Verification Option */}
                    <div
                        className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
                        onClick={() => handleVerificationTypeSelect('bill-scan')}
                    >
                        <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fas fa-file-invoice text-blue-600 text-xl"></i>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Document Verification</h3>
                        <p className="text-gray-600 mb-3">Upload proof of residency and complete face verification</p>
                        <ul className="text-left text-gray-600 space-y-1 mb-4 text-sm">
                            <li className="flex items-center">
                                <i className="fas fa-check-circle text-green-500 mr-2 text-xs"></i>
                                <span>Upload proof of residency (Utility bills, Bank statements)</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-check-circle text-green-500 mr-2 text-xs"></i>
                                <span>Additional supporting documents</span>
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-check-circle text-green-500 mr-2 text-xs"></i>
                                <span>Face verification for biometric confirmation</span>
                            </li>
                        </ul>
                        <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg font-bold hover:opacity-90 transition-opacity text-sm">
                            Select Document Verification
                        </button>
                    </div>
                </div>
            </div>
            {/* Back/Next buttons */}
            <div className="flex gap-3">
                <button
                    onClick={handleBack}
                    className="flex-1 py-3 px-4 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 font-semibold transition-all shadow-sm"
                >
                    Back
                </button>
                {/* Optional: You can add a skip button or remove the Next button
                    since selection is handled by clicking the cards */}
            </div>
        </div>
    );
};

export default Step3VerificationMethod;