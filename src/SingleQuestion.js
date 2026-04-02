import React, { useState } from 'react';
import { BsPlusLg } from 'react-icons/bs';
import { BiMinus } from 'react-icons/bi';

export default function SingleQuestion({ question, answer }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="border border-gray-400 rounded-lg bg-white mb-4">
      {/* Question Section */}
      <article className="flex items-center justify-between p-4 lg:p-6">
        <h2 
          className="cursor-pointer font-semibold text-lg" 
          onClick={() => setShowAnswer(!showAnswer)}
        >
          {question}
        </h2>

        <button 
          onClick={() => setShowAnswer(!showAnswer)}
          className="text-xl"
          aria-label="Toggle Answer"
        >
          {showAnswer ? <BiMinus /> : <BsPlusLg />}
        </button>
      </article>

    
      {showAnswer && (
        <article className="border-t border-gray-400 p-4 lg:p-6">
          <p className="text-gray-600 leading-relaxed">
            {answer}
          </p>
        </article>
      )}
    </div>
  );
}
























