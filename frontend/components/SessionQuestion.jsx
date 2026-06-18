import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AnswerBox from './AnswerBox';
import {Link} from "react-router-dom"
const SessionQuestion = () => {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [openAnswers, setOpenAnswers] = useState({});
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  useEffect(() => {
    const fetchAllQuestions = async () => {
      try {
        const response = await axios.get(`${backendUrl}/api/session/getSession/${id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });

        const fetchedQuestions = response.data.particularSession.questions;
        setQuestions(fetchedQuestions);
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    };

    fetchAllQuestions();
  }, [id]);

  const toggleAnswer = (index) => {
    setOpenAnswers((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    
    <div className="min-h-screen p-10 px-40 bg-gradient-to-br from-[#f3f4f6] via-[#e0e7ff] to-[#c7d2fe] dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">Questions</h1>
      {questions.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No questions found.</p>
      ) : (
        questions.map((q, index) => (
          <div
            key={q._id}
            className="w-[80%] bg-white/80 dark:bg-white/10 backdrop-blur-sm shadow-xl rounded-2xl p-6 mb-8 border border-gray-300 dark:border-gray-700 transition-all duration-300"
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0 break-words text-lg font-semibold text-gray-900 dark:text-white">
                Q{index + 1}: {q.question}
              </div>
              <Link
                to={`/session/detailedAnswer/${q._id}`}
                className=" cursor-pointer mr-2 text-sm text-green-600 hover:text-green-800 font-semibold transition-all duration-200 whitespace-nowrap border border-green-600 rounded px-3 py-1 bg-green-50 dark:bg-green-900 dark:text-green-300"
              >
                Detailed Answer
              </Link>
              <button
                onClick={() => toggleAnswer(index)}
                className="text-sm text-blue-600 hover:text-blue-800 font-semibold transition-all duration-200 whitespace-nowrap"
              >
                {openAnswers[index] ? 'Hide Answer' : 'Show Answer'}
              </button>
            </div>

            {openAnswers[index] && (
              <div className="mt-4 animate-fade-in">
                <p className="text-gray-800 dark:text-gray-300 font-medium mb-2">Answer:</p>
                <AnswerBox text={q.answer} />

                {q.note && (
                  <>
                    <p className="mt-4 text-gray-800 dark:text-gray-300 font-medium">Note:</p>
                    <AnswerBox text={q.note} />
                  </>
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default SessionQuestion;
