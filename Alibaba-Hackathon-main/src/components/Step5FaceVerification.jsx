// Step5FaceVerification.jsx
import React from 'react';

const Step5FaceVerification = ({ verificationType, handleFaceVerificationComplete, handleFaceVerificationBack }) => {
    return (
        <div className="space-y-4">
            {/* Header */}
            <header className="text-center mb-4">
                <h1 className="text-xl font-bold text-gray-800 mb-1">Face Verification</h1>
                <p className="text-sm text-gray-600">Verify your identity with a quick face scan</p>
            </header>
            {/* Progress Indicator */}
            <div className="mb-4">
                <div className="flex items-center justify-between relative">
                    {/* Progress line */}
                    <div className="absolute top-3 left-0 right-0 h-0.5 bg-gray-200 z-0"></div>
                    <div className="absolute top-3 left-0 w-4/5 h-0.5 bg-blue-600 z-10"></div>
                    {/* Steps */}
                    <div className="relative z-20 flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mb-1">
                            <i className={verificationType === 'id-scan' ? "fas fa-id-card" : "fas fa-file-invoice"} text-xs></i>
                        </div>
                        <span className="text-[10px] font-medium text-gray-800">{verificationType === 'id-scan' ? 'ID Scan' : 'Document Scan'}</span>
                    </div>
                    <div className="relative z-20 flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mb-1">
                            <i className="fas fa-camera text-xs"></i>
                        </div>
                        <span className="text-[10px] font-medium text-gray-800">Face Verification</span>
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
                <div className="grid grid-cols-1 gap-4">
                    {/* Instructions */}
                    <div>
                        <h2 className="font-bold text-gray-800 mb-2">How It Works</h2>
                        <p className="text-xs text-gray-600 mb-3">
                            We'll capture a photo of your face to verify it matches the {verificationType === 'id-scan' ? 'ID' : 'documents'} you provided.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-start">
                                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">
                                    1
                                </div>
                                <p className="text-xs text-gray-600">Position your face within the frame</p>
                            </div>
                            <div className="flex items-start">
                                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">
                                    2
                                </div>
                                <p className="text-xs text-gray-600">Ensure good lighting and remove any accessories</p>
                            </div>
                            <div className="flex items-start">
                                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0 text-xs">
                                    3
                                </div>
                                <p className="text-xs text-gray-600">Look directly at the camera and follow the prompts</p>
                            </div>
                        </div>
                        <div className="mt-3 p-2 bg-blue-50 rounded">
                            <div className="flex items-start">
                                <i className="fas fa-info-circle text-blue-500 text-sm mt-0.5 mr-2"></i>
                                <p className="text-xs text-gray-600">
                                    Your privacy is important to us. Face data is encrypted and securely processed, and will be deleted after verification.
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Camera Preview */}
                    <div>
                        <h2 className="font-bold text-gray-800 mb-2">Face Capture</h2>
                        <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-3" style={{ height: '200px' }}>
                            {/* Camera placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <i className="fas fa-camera text-white text-2xl mb-2"></i>
                                    <p className="text-white text-xs">Camera Preview</p>
                                </div>
                            </div>
                            {/* Face overlay guide */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-32 h-32 rounded-full border border-green-500 opacity-70"></div>
                            </div>
                        </div>
                        <button
                            onClick={handleFaceVerificationComplete} // Simulate completion directly for now
                            className="w-full py-2.5 rounded-md bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium hover:opacity-90 transition-opacity text-sm"
                        >
                            <i className="fas fa-camera mr-1 text-xs"></i>
                            Start Face Verification
                        </button>
                    </div>
                </div>
                {/* Navigation Buttons - Only show Complete button since we're skipping previous steps */}
                <div className="flex justify-end mt-3 pt-2 border-t border-gray-200">
                    <button
                        onClick={handleFaceVerificationComplete}
                        className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded font-medium hover:opacity-90 transition-opacity text-xs"
                    >
                        Complete Verification
                        <i className="fas fa-arrow-right ml-1 text-[10px]"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step5FaceVerification;