import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import logo from "../assets/Koskaer_logo.png";

export default function Navbar() {
  const { isAuthenticated, username, logout } = useAuthStore();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-28 items-center">
          <Link to="/" className="flex items-center" aria-label="Koskaer home">
            <img src={logo} alt="Koskaer" className="h-40 w-auto" />
          </Link>
          <div className="flex items-center gap-6">
            <Link
              to="/products"
              className="text-sm text-gray-600 hover:text-rose-600 transition-colors"
            >
              Products
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/admin"
                  className="text-sm text-gray-600 hover:text-rose-600 transition-colors"
                >
                  Dashboard
                </Link>
                <span className="text-sm text-gray-400">Hi, {username}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-600 hover:text-rose-600 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-sm text-gray-600 hover:text-rose-600 transition-colors"
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
