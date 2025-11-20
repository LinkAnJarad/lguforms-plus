// SignupForm.jsx
import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Step1BasicInfo from './Step1BasicInfo'; // Adjust path as needed
import Step2VerificationCode from './Step2VerificationCode'; // Adjust path as needed
import Step3VerificationMethod from './Step3VerificationMethod'; // Adjust path as needed
import Step4IdScan from './Step4IdScan'; // Adjust path as needed
import Step4BillScan from './Step4BillScan'; // Adjust path as needed
import Step5FaceVerification from './Step5FaceVerification'; // Adjust path as neededas needed
import DashboardImage from '../images/Dashboard.png';

const SignupForm = ({ onSignupComplete }) => {
    const [step, setStep] = useState(1); // 1: Basic Info, 2: Verification Code, 3: Verification Method, 4: Scan, 5: Face Verification
    const [formData, setFormData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
        hasMiddleName: true,
        selectedIdType: ''
    });
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
    const [passwordErrors, setPasswordErrors] = useState([]);
    const [verificationType, setVerificationType] = useState(''); // 'id-scan' or 'bill-scan'
    const [idData, setIdData] = useState({
        idType: '',
        idNumber: '',
        issueDate: '',
        expiryDate: '',
        frontImage: '',
        backImage: ''
    });
    const [billData, setBillData] = useState({
        documentType: '',
        providerIssuer: '',
        billingPeriod: '',
        accountNumberLast4: '',
        documentPath: '',
        additionalDocumentPath: ''
    });
    const [faceData, setFaceData] = useState({
        faceImagePath: '',
        isVerified: false
    });

    const validatePassword = (password) => {
        const errors = [];
        if (password.length < 8) errors.push('Must be at least 8 characters');
        if (!/[A-Z]/.test(password)) errors.push('At least one uppercase letter');
        if (!/\d/.test(password)) errors.push('At least one number');
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push('At least one symbol');
        return errors;
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name === 'noMiddleName') {
            // If checked, they don't have a middle name
            setFormData(prev => ({
                ...prev,
                hasMiddleName: !checked,
                // optionally clear the middleName field if unchecked
                middleName: checked ? '' : prev.middleName
            }));
            return;
        }
        // For middle name input, auto-uncheck the "no middle name" box
        if (name === 'middleName') {
            setFormData(prev => ({
                ...prev,
                middleName: value,
                hasMiddleName: value.length > 0  // if they type something, they *have* a middle name
            }));
            return;
        }
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handlePasswordChange = (e) => {
        const password = e.target.value;
        setFormData(prev => ({ ...prev, password }));
        setPasswordErrors(validatePassword(password));
    };

    const handleConfirmPasswordChange = (e) => {
        setFormData(prev => ({ ...prev, confirmPassword: e.target.value }));
    };

    const handleVerificationCodeChange = (index, value) => {
        if (value.length > 1 || !/^\d*$/.test(value)) return;
        const newCode = [...verificationCode];
        newCode[index] = value;
        setVerificationCode(newCode);
        // Auto focus to next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`code-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
        // Auto verify when all 6 digits are entered
        if (index === 5 && value) {
            const fullCode = [...newCode.slice(0, 5), value].join('');
            if (fullCode.length === 6) {
                setTimeout(() => handleVerifyCode(fullCode), 300);
            }
        }
    };

    const handleVerificationCodeKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
            const prevInput = document.getElementById(`code-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    const validateStep1 = () => {
        const errors = [];
        if (!formData.firstName.trim()) errors.push('First name is required');
        if (!formData.lastName.trim()) errors.push('Last name is required');
        if (formData.hasMiddleName && !formData.middleName.trim()) {
            errors.push('Middle name is required');
        }
        if (!formData.email.trim()) errors.push('Email is required');
        if (!formData.phone.trim()) errors.push('Phone number is required');
        if (formData.password !== formData.confirmPassword) errors.push('Passwords do not match');
        const passwordValidation = validatePassword(formData.password);
        if (passwordValidation.length > 0) errors.push(...passwordValidation);
        // Validate phone format
        const phoneRegex = /^09\d{9}$/; // Exactly 09 followed by 9 digits (total 11 characters)
        if (!phoneRegex.test(formData.phone)) {
            errors.push('Phone must be in 09 format (e.g., 09123456789)');
        }
        return errors;
    };

    const handleNextStep1 = () => {
        const errors = validateStep1();
        if (errors.length > 0) {
            alert('Please fix the following errors:\n' + errors.join('\n'));
            return;
        }
        setStep(2);
    };

    const handleVerifyCode = (code = null) => {
        const fullCode = code || verificationCode.join('');
        if (fullCode.length !== 6) {
            alert('Please enter a 6-digit code');
            return;
        }
        // Skip ID/Bill verification, go directly to face verification
        setStep(5);
    };

    const handleVerificationTypeSelect = (type) => {
        setVerificationType(type);
        // Skip ID/Bill scan step, go directly to face verification
        setStep(5);
    };

    const handleCompleteSignup = () => {
        // In real app, proceed with eKYC completion
        onSignupComplete();
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    // Handle completion of ID or Bill scan, proceed to face verification
    const handleScanNext = () => {
        // Skip to face verification step
        setStep(5);
    };

    const handleScanBack = () => {
        setStep(3); // Go back to verification type selection
    };

    // Handle completion of face verification, proceed to information display
    const handleFaceVerificationComplete = async () => {
        try {
            console.log('Starting signup process...');

            // Prepare data for API
            const signupData = {
                firstName: formData.firstName,
                middleName: formData.middleName || null,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                verificationType: verificationType,
                idData: verificationType === 'id-scan' ? idData : null,
                billData: verificationType === 'bill-scan' ? billData : null,
                faceData: faceData
            };

            console.log('Signup data:', signupData);

            // Send data to API
            // Note: Adjust this path based on your XAMPP htdocs location
            const apiUrl = 'http://localhost/Hackathon/Alibaba/Alibaba-Hackathon/api/signup.php';

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(signupData)
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);

            // Check if response is ok
            if (!response.ok) {
                const text = await response.text();
                console.error('Server response:', text);
                alert(`Server error (${response.status}): ${text.substring(0, 200)}`);
                return;
            }

            const result = await response.json();
            console.log('API response:', result);

            if (result.success) {
                // Auto-login after successful signup by calling the parent callback
                alert("Signup successful! Logging you in...");
                onSignupComplete(); // This will trigger the login process in App.jsx
            } else {
                alert("Signup failed: " + result.message);
            }
        } catch (error) {
            console.error('Error during signup:', error);
            console.error('Error details:', error.message);
            alert("An error occurred during signup: " + error.message + "\n\nCheck browser console (F12) for details.");
        }
    };


    // Handle back from face verification
    const handleFaceVerificationBack = () => {
        setStep(4); // Go back to scan step
    };

    // Handle completion of information display, proceed to final signup
    const handleInformationComplete = () => {
        handleCompleteSignup();
    };

    // Handle back from information display
    const handleInformationBack = () => {
        setStep(5); // Go back to face verification step
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8"
            style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif', backgroundColor: '#f8fafc' }}>
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 border border-gray-100">
                {/* Logo */}
                <div className="text-center mb-6">
                    <img
                        src={DashboardImage}
                        alt="Dashboard Logo"
                        className="mx-auto w-32 h-32 object-contain"
                    />
                </div>
                {/* Updated Progress Bar - 6 bars */}
                <div className="flex gap-2 mb-6">
                    <div className={`h-1 flex-1 rounded ${step >= 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded ${step >= 4 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded ${step >= 5 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                    <div className={`h-1 flex-1 rounded ${step >= 6 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                    {step === 1 && "Let's Get Started!"}
                    {step === 2 && 'Verify Your Account'}
                    {step === 3 && 'Select Verification Method'}
                    {step === 4 && 'Scan Your ID/Document'}
                    {step === 5 && 'Face Verification'}
                </h2>
                {step === 1 && (
                    <Step1BasicInfo
                        formData={formData}
                        showPassword={showPassword}
                        showConfirmPassword={showConfirmPassword}
                        passwordErrors={passwordErrors}
                        handleInputChange={handleInputChange}
                        handlePasswordChange={handlePasswordChange}
                        handleConfirmPasswordChange={handleConfirmPasswordChange}
                        setShowPassword={setShowPassword}
                        setShowConfirmPassword={setShowConfirmPassword}
                        handleNextStep1={handleNextStep1}
                    />
                )}
                {step === 2 && (
                    <Step2VerificationCode
                        formData={formData}
                        verificationCode={verificationCode}
                        handleVerificationCodeChange={handleVerificationCodeChange}
                        handleVerificationCodeKeyDown={handleVerificationCodeKeyDown}
                        handleVerifyCode={handleVerifyCode}
                        handleBack={handleBack}
                    />
                )}
                {step === 3 && (
                    <Step3VerificationMethod
                        handleVerificationTypeSelect={handleVerificationTypeSelect}
                        handleBack={handleBack}
                    />
                )}
                {step === 4 && (
                    <div className="space-y-4">
                        {verificationType === 'id-scan' && (
                            <Step4IdScan
                                handleScanBack={handleScanBack}
                                handleScanNext={handleScanNext}
                            />
                        )}
                        {verificationType === 'bill-scan' && (
                            <Step4BillScan
                                handleScanBack={handleScanBack}
                                handleScanNext={handleScanNext}
                            />
                        )}
                    </div>
                )}
                {step === 5 && (
                    <Step5FaceVerification
                        verificationType={verificationType}
                        handleFaceVerificationComplete={handleFaceVerificationComplete}
                        handleFaceVerificationBack={handleFaceVerificationBack}
                    />
                )}
                {/* Footer */}
                <div className="mt-6 pt-4 border-t border-gray-200 text-center">
                    <p className="text-xs text-gray-500">
                        {/* A Service of the Philippine Government */}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;