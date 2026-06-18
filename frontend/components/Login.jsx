import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Optional if using React Router
import axios from "axios"; // Optional if you plan to make API calls
// import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../src/context/userContext";
const Login = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  // console.log("URL: ",backendUrl)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate= useNavigate();
  const userState=useContext(UserContext)
  const {setIsAuthenticated}=userState
  useEffect(()=>{
    const token=localStorage.getItem("token")
    if(token){
      navigate("/")
    }
  },[])
  const handleLogin = async (e) => {
    e.preventDefault();
    // console.log("Email:", email);
    // console.log("Password:", password);
    const data={
        "email": email,
        "password": password
    }
    try {
        const response = await axios.post(`${backendUrl}/api/users/login`, data, {
          headers: { 
            "Content-Type": "application/json"
          } 
        });
        const token = response.data.token;
        console.log("Token:", token);
        setIsAuthenticated(true);
        localStorage.setItem("token", token); // Store token in localStorage
        alert("Login successful!");

        // Redirect to dashboard or another page
        navigate("/");
        // Optionally, you can also clear the form fields   
        setEmail("");
        setPassword("");
    }catch (error) {
        console.error("Error during login:", error);
        alert("Login failed. Please check your credentials.");
        setEmail("");
        setPassword("");    
        return;
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-yellow-100">
      <div className="bg-white shadow-2xl p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition duration-300"
          >
            Login
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
