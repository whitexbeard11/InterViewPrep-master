import React from 'react';
import { Link } from 'react-router-dom';
const SessionCard = ({ sessionId, role, experience, questions}) => {
  const initials = role
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  //  console.log("Question ",questions)
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full sm:w-[320px] border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-200 to-purple-300 flex items-center justify-center font-bold text-xl text-gray-800 shadow-sm">
          {initials}
        </div>
        <div className="text-left">
          <h3 className="text-lg font-semibold text-gray-800">{role}</h3>
          <p className="text-xs text-gray-500">Interview Prep Track</p>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4">
        Preparing for <span className="font-medium">{role.toLowerCase()}</span> interviews with curated Q&A.
      </p>

      {/* Stats */}
      <div className="flex flex-wrap gap-2 text-sm text-gray-700 mb-4">
        <div className="bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
          💼 {experience} Years Experience
        </div>
        <div className="bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
          📘 {questions.length} Q&A
        </div>
      </div>

      {/* Button */}
      <Link to={`/session/${sessionId}`}
        className="mt-auto bg-indigo-500 text-white text-sm font-medium py-2 px-4 rounded-full hover:bg-indigo-600 transition-all cursor-pointer"
      >
        See All Questions
      </Link>
    </div>
  );
};

export default SessionCard;
