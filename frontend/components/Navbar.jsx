import { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../src/context/userContext";
import axios from "axios";
const Navbar = () => {
  const navigate = useNavigate();
  const userState = useContext(UserContext);

  const { isAuthenticated, setIsAuthenticated } = userState;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const token = localStorage.getItem("token");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && token !== "") {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      // navigate("/login");
    }
  }, [setIsAuthenticated, navigate]);

  const handleLogout = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/users/logout`,{
                    headers: {
                        Authorization: `Bearer ${token}`, // ✅ Required for protected route
                    },
                });
      console.log("User Info:", response);
      // Clear the token from localStorage
      localStorage.removeItem("token");
      setIsAuthenticated(false); // Update the authentication state
      navigate("/login"); // Redirect to login page
      alert("Logout successful!");
    } catch (error) {
      console.log("Error during logout:", error);
      alert("Logout failed. Please try again.");
    }
  }

  return (
    <nav className="bg-gradient-to-br from-yellow-50 to-yellow-100 w-full px-6 py-4 flex justify-between items-center shadow-sm">
      {/* Left: Logo */}
      <div>
        <Link to="/" className="text-xl font-bold text-black">
          Interview Prep AI
        </Link>
      </div>

      {/* Right side */}
      {isAuthenticated ? (
        <button
          onClick={handleLogout}
          className="bg-red-500 cursor-pointer text-white px-6 py-2 rounded-full font-medium shadow hover:brightness-105 transition"
        >
          Logout
        </button>
      ) : (
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-6 py-2 rounded-full font-medium shadow hover:brightness-105 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-6 py-2 rounded-full font-medium shadow hover:brightness-105 transition"
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
