import { useState } from "react";
import { api } from "../lib/api";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";

interface User {
  id: number;
  email: string;
  name: string;
  verified: boolean;
  role: string;
}

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (email: string, password: string) => {
    if (!password) {
      setError("Please enter your password");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      const res = await api.post("/auth/login", { email, password });
      const userData = res.data as User;
      
      // Store user info in localStorage
      localStorage.setItem("userId", userData.id.toString());
      localStorage.setItem("userName", userData.name);
      localStorage.setItem("userEmail", userData.email);
      localStorage.setItem("userRole", userData.role);
      localStorage.setItem("userVerified", userData.verified.toString());
      
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (err: any) {
      const errorMsg = err.response?.data?.detail || "Login failed. Please check your credentials.";
      setError(errorMsg);
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <LoginForm onLogin={handleLogin} isLoading={isLoading} error={error} />
    </div>
  );
}
