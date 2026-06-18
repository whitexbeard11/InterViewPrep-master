import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const AddSession = () => {
  const [role, setRole] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [topicsToFocusOn, setTopicsToFocusOn] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const validate = () => {
    const newErrors = {};
    if (!role.trim()) newErrors.role = 'Role is required';
    if (!yearsOfExperience.trim()) newErrors.yearsOfExperience = 'Experience is required';
    return newErrors;
  };
  const navigate=useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const data = {
      Role: role,
      YearsOfExperience: yearsOfExperience,
      TopicsToFocusOn: topicsToFocusOn,
      Description: description,
    };

    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.post(`${backendUrl}/api/ai/ask`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(response);
      navigate(`/session/${response.data.sessionId}`)
      // Optional: reset form or redirect
    } catch (error) {
      console.log('Error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex justify-center items-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1f2a3b] p-8 rounded-xl shadow-xl w-full max-w-xl text-white space-y-6"
      >
        <h2 className="text-2xl font-bold border-b border-blue-500 pb-2">Add New Session</h2>

        {/* Role */}
        <div>
          <label htmlFor="role" className="block text-sm font-semibold mb-1">
            Role <span className="text-red-400">*</span>
          </label>
          <input
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Backend Developer"
          />
          {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role}</p>}
        </div>

        {/* Years of Experience */}
        <div>
          <label htmlFor="yearsOfExperience" className="block text-sm font-semibold mb-1">
            Years of Experience <span className="text-red-400">*</span>
          </label>
          <input
            id="yearsOfExperience"
            value={yearsOfExperience}
            onChange={(e) => setYearsOfExperience(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., 2"
            type="number"
            min="0"
          />
          {errors.yearsOfExperience && (
            <p className="text-red-400 text-sm mt-1">{errors.yearsOfExperience}</p>
          )}
        </div>

        {/* Topics to Focus On */}
        <div>
          <label htmlFor="topicsToFocusOn" className="block text-sm font-semibold mb-1">
            Topics to Focus On
          </label>
          <input
            id="topicsToFocusOn"
            value={topicsToFocusOn}
            onChange={(e) => setTopicsToFocusOn(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., DSA, React"
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Brief summary or goals of the session"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full ${
            isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          } transition-all text-white font-semibold py-2 rounded shadow-md`}
        >
          {isLoading ? 'Generating...' : 'Submit'}
        </button>

        {/* Loading Message */}
        {isLoading && (
          <div className="flex items-center justify-center space-x-2 text-blue-300 mt-4">
            <svg
              className="animate-spin h-5 w-5 text-blue-300"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
              ></path>
            </svg>
            <p className="text-sm font-medium">Generating interview questions. Please wait...</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default AddSession;
