import { useState } from "react";
import { api } from "../lib/api";
import { useNavigate } from "react-router-dom";
import SignupForm from "../components/SignupForm";

export default function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignupComplete = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Get form data from component and submit registration
      // For now, navigate to login after successful signup
      // The form data submission should happen in the SignupForm component
      navigate("/login");
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || "Signup failed. Please try again.";
      setError(errorMsg);
      console.error("Signup error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <SignupForm onSignupComplete={handleSignupComplete} />
    </div>
  );
}
