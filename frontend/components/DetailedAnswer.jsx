import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AnswerBox from './AnswerBox'; // Adjust the path if needed

const DetailedAnswer = () => {
  const [answer, setAnswer] = useState('');
  const [question, setQuestion] = useState('');
  const { id } = useParams();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  useEffect(() => {
    const token = localStorage.getItem('token');
    const fetchAnswer = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/questions/detailedAnswer/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setAnswer(response.data.explanation);
        setQuestion(response.data.title);
      } catch (error) {
        console.error(error);
      }
    };
    fetchAnswer();
  }, [id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 p-6 flex justify-center items-center">
      <div className="bg-[#1f2a3b] text-white rounded-xl shadow-2xl p-8 max-w-3xl w-full">
        <h1 className="text-2xl font-semibold mb-4 border-b border-blue-500 pb-2">
          {question || 'Loading...'}
        </h1>
        {answer ? (
          <AnswerBox text={answer} />
        ) : (
          <p className="text-blue-200">Fetching detailed answer...</p>
        )}
      </div>
    </div>
  );
};

export default DetailedAnswer;
