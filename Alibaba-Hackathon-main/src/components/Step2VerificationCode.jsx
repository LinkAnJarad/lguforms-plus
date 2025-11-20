// Step2VerificationCode.jsx
import React from 'react';

const Step2VerificationCode = ({
    formData,
    verificationCode,
    handleVerificationCodeChange,
    handleVerificationCodeKeyDown,
    handleVerifyCode,
    handleBack
}) => {
    return (
        <div className="space-y-5">
            <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">
                    Enter the 6-digit code sent to
                </p>
                <p className="font-semibold text-gray-900">{formData.email}</p>
            </div>

            <div className="flex justify-center gap-2">
                {verificationCode.map((digit, index) => (
                    <input
                        key={index}
                        id={`code-${index}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleVerificationCodeChange(index, e.target.value)}
                        onKeyDown={(e) => handleVerificationCodeKeyDown(index, e)}
                        className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                    />
                ))}
            </div>

            <div className="text-center">
                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    Resend code
                </button>
            </div>

            <div className="flex gap-3">
                <button
                    onClick={handleBack}
                    className="flex-1 py-3 px-4 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 font-semibold transition-all shadow-sm"
                >
                    Back
                </button>
                <button
                    onClick={() => handleVerifyCode()}
                    className="flex-1 text-white py-3 px-4 rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 font-semibold transition-all shadow-md"
                    style={{ backgroundColor: '#1e40af' }}
                >
                    Verify
                </button>
            </div>
        </div>
    );
};

export default Step2VerificationCode;