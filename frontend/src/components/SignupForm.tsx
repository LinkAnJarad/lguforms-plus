import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Step1BasicInfo from './Step1BasicInfo';
import Step2VerificationCode from './Step2VerificationCode';
import Step3VerificationMethod from './Step3VerificationMethod';
import Step4IdScan from './Step4IdScan';
import Step4BillScan from './Step4BillScan';
import Step5FaceVerification from './Step5FaceVerification';
import DashboardImage from '../images/Dashboard.png';
import { api } from '../lib/api';

interface SignupFormProps {
  onSignupComplete?: () => void;
}

const SignupForm: React.FC<SignupFormProps> = ({ onSignupComplete }) => {
    const [step, setStep] = useState(1);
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
    const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
    const [verificationType, setVerificationType] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [registrationError, setRegistrationError] = useState<string | null>(null);


    const validatePassword = (password: string) => {
        const errors: string[] = [];
        if (password.length < 8) errors.push('Must be at least 8 characters');
        if (!/[A-Z]/.test(password)) errors.push('At least one uppercase letter');
        if (!/\d/.test(password)) errors.push('At least one number');
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push('At least one symbol');
        return errors;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        if (name === 'noMiddleName') {
            setFormData(prev => ({
                ...prev,
                hasMiddleName: !checked,
                middleName: checked ? '' : prev.middleName
            }));
            return;
        }
        if (name === 'middleName') {
            setFormData(prev => ({
                ...prev,
                middleName: value,
                hasMiddleName: value.length > 0
            }));
            return;
        }
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const password = e.target.value;
        setFormData(prev => ({ ...prev, password }));
        setPasswordErrors(validatePassword(password));
    };

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, confirmPassword: e.target.value }));
    };

    const handleVerificationCodeChange = (index: number, value: string) => {
        if (value.length > 1 || !/^\d*$/.test(value)) return;
        const newCode = [...verificationCode];
        newCode[index] = value;
        setVerificationCode(newCode);
        if (value && index < 5) {
            const nextInput = document.getElementById(`code-${index + 1}`) as HTMLInputElement;
            if (nextInput) nextInput.focus();
        }
        if (index === 5 && value) {
            const fullCode = [...newCode.slice(0, 5), value].join('');
            if (fullCode.length === 6) {
                setTimeout(() => handleVerifyCode(fullCode), 300);
            }
        }
    };

    const handleVerificationCodeKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
            const prevInput = document.getElementById(`code-${index - 1}`) as HTMLInputElement;
            if (prevInput) prevInput.focus();
        }
    };

    const validateStep1 = () => {
        const errors: string[] = [];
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
        const phoneRegex = /^09\d{9}$/;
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

    const handleVerifyCode = (code?: string) => {
        const fullCode = code || verificationCode.join('');
        if (fullCode.length !== 6) {
            alert('Please enter a 6-digit code');
            return;
        }
        setStep(5); // Skip to face verification
    };

    const handleVerificationTypeSelect = (type: string) => {
        setVerificationType(type);
        setStep(5); // Skip to face verification
    };

    const handleCompleteSignup = async () => {
        setIsSubmitting(true);
        setRegistrationError(null);
        
        try {
            const fullName = formData.middleName
              ? `${formData.firstName} ${formData.middleName} ${formData.lastName}`
              : `${formData.firstName} ${formData.lastName}`;
            
            await api.post('/auth/register', {
              email: formData.email,
              password: formData.password,
              name: fullName
            });
            
            if (onSignupComplete) {
              onSignupComplete();
            }
        } catch (err: any) {
            const errorMsg = err.response?.data?.detail || 'Registration failed. Please try again.';
            setRegistrationError(errorMsg);
            console.error('Registration error:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    const handleScanNext = () => {
        setStep(5);
    };

    const handleScanBack = () => {
        setStep(3);
    };

    const handleFaceVerificationComplete = () => {
        handleCompleteSignup();
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return <Step1BasicInfo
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
                />;
            case 2:
                return <Step2VerificationCode
                    formData={formData}
                    verificationCode={verificationCode}
                    handleVerificationCodeChange={handleVerificationCodeChange}
                    handleVerificationCodeKeyDown={handleVerificationCodeKeyDown}
                    handleVerifyCode={handleVerifyCode}
                    handleBack={handleBack}
                />;
            case 3:
                return <Step3VerificationMethod
                    handleVerificationTypeSelect={handleVerificationTypeSelect}
                    handleBack={handleBack}
                />;
            case 4:
                return verificationType === 'id-scan'
                    ? <Step4IdScan handleScanBack={handleScanBack} handleScanNext={handleScanNext} />
                    : <Step4BillScan handleScanBack={handleScanBack} handleScanNext={handleScanNext} />;
            case 5:
                return <Step5FaceVerification
                    verificationType={verificationType}
                    handleFaceVerificationComplete={handleFaceVerificationComplete}
                    handleFaceVerificationBack={handleScanBack}
                />;
            default:
                return <div>Unknown step</div>;
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4" style={{ fontFamily: 'Manrope, sans-serif', backgroundColor: '#e3f0f6' }}>
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-6">
                    <img src={DashboardImage} alt="Logo" className="mx-auto w-24 h-24 object-contain" />
                    <h1 className="text-2xl font-bold text-gray-800 mt-2">Create Your Account</h1>
                    <p className="text-sm text-gray-600">Step {step} of 5</p>
                </div>
                {renderStep()}
                {registrationError && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                        <p className="text-sm text-red-700 font-medium">{registrationError}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SignupForm;
