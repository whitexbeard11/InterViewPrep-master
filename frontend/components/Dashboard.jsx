import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../src/context/userContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import SessionCard from './SessionCard';
import { Trash2 } from 'lucide-react';

const Dashboard = () => {
  const [session, setSession] = useState(null);
  const userState = useContext(UserContext);
  const { user, setUser, isAuthenticated, setIsAuthenticated } = userState;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
    const fetchUserInfo = async () => {
        console.log("HI")
      try {
        const response = await axios.get(`${backendUrl}/api/users/getUser`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data.user);
      } catch (error) {
        console.error("Error fetching user info:", error);
        setUser({});
      }
    };
    const fetchSessions = async () => {
      try {
        const response = await axios.get(`${backendUrl}/api/session/getAllSessions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSession(response.data);
      } catch (error) {
        console.error("Error fetching sessions:", error);
        setSession([]);
      }
    };
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      navigate("/login");
    }

    


    fetchUserInfo();
    fetchSessions();
  }, [navigate, setIsAuthenticated, setUser]);

  const deleteSession=async(id)=>{
    console.log(id);
    const token = localStorage.getItem("token");
    try {
        const response=await axios.get(`${backendUrl}/api/session/deleteSession/${id}`,{
            headers: { Authorization: `Bearer ${token}` },
        })
        console.log("deleted Successfully ",response);
    } catch (error) {
        console.log("Error: ",error);
    }
    fetchSessions();
  }
  

  return (
    <>
      <Navbar />
      <div className="text-center mt-10 text-xl font-semibold">
        {!isAuthenticated ? (
          "Please Log In"
        ) : session === null ? (
          "Loading sessions..."
        ) : session.length === 0 ? (
          "No sessions found"
        ) : (
          <div className="mt-10 flex flex-wrap justify-center gap-6 px-4">
            {session.map((s) => (
              <div key={s._id} className="relative group">
                <SessionCard
                  sessionId={s._id}
                  role={s.Role}
                  experience={s.YearsOfExperience}
                  questions={s.questions}
                  updatedAt={s.updatedAt}
                />
                <button
                  onClick={()=>deleteSession(s._id)}
                  className="absolute cursor-pointer top-3 right-3 bg-white text-red-600 p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  title="Delete session"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Add New Button - Fixed in Bottom Right */}
      <button
        className="fixed cursor-pointer bottom-6 right-6 bg-blue-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-all"
        onClick={() => navigate('/add-session')}
      >
        Add New
      </button>
    </>
  );
};

export default Dashboard;