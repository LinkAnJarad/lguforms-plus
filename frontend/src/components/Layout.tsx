import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { role, logout } = useAuth();
  const hideHeader = ['/login', '/register'].includes(location.pathname);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {!hideHeader && (
        <header className="bg-white border-b">
          <div className="max-w-6xl mx-auto px-4 py-3 flex gap-4 items-center">
            <span className="font-bold text-lg">SmartBarangay Forms</span>
            <nav className="flex gap-4 text-sm w-full">
              {role === 'resident' && (
                <>
                  <Link to="/dashboard">Dashboard</Link>
                  <Link to="/submit">Submit Form</Link>
                </>
              )}
              {role === 'admin' && (
                <>
                  <Link to="/admin/review">Admin Review</Link>
                  <Link to="/test/extract" className="text-purple-600">Test AI</Link>
                  <Link to="/test/pdf-autofill" className="text-pink-600">PDF Auto-Fill</Link>
                </>
              )}
              <div className="ml-auto">
                {role ? (
                  <button onClick={handleLogout}>Logout</button>
                ) : (
                  <Link to="/login">Login</Link>
                )}
              </div>
            </nav>
          </div>
        </header>
      )}
      <main className={hideHeader ? "flex-1 w-full" : "flex-1 max-w-6xl mx-auto w-full px-4 py-6"}>{children}</main>
      {!hideHeader && <footer className="border-t bg-white text-center text-xs py-4">© {new Date().getFullYear()} Barangay eGov</footer>}
    </div>
  );
}
