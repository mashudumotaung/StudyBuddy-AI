
import React, { useState } from 'react';
import { Document, QuizQuestion } from '../types';
import { generateQuiz } from '../services/geminiService';

interface QuizModuleProps {
  documents: Document[];
}

const QuizModule: React.FC<QuizModuleProps> = ({ documents }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = async () => {
    if (documents.length === 0) {
      alert("Please upload some accounting notes first!");
      return;
    }
    setIsLoading(true);
    setQuizFinished(false);
    const context = documents.map(d => d.content).join("\n\n");
    const result = await generateQuiz(context);
    setQuestions(result);
    setCurrentIdx(0);
    setScore(0);
    setIsLoading(false);
  };

  const handleAnswer = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (idx === questions[currentIdx].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-600 font-medium">Generating questions from your notes...</p>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border text-center space-y-6 max-w-md mx-auto">
        <div className="text-6xl mb-4">🏆</div>
        <h2 className="text-2xl font-bold text-slate-800">Quiz Completed!</h2>
        <p className="text-slate-600">You scored <span className="text-indigo-600 font-bold">{score}/{questions.length}</span></p>
        <button 
          onClick={startQuiz}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border shadow-sm px-6">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 text-3xl mx-auto mb-6">
          <i className="fas fa-brain"></i>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Accounting Knowledge Test</h3>
        <p className="text-slate-500 mb-8">Test your understanding of the uploaded materials with AI-generated quizzes.</p>
        <button 
          onClick={startQuiz}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 mx-auto"
        >
          <i className="fas fa-bolt"></i>
          Generate Quiz
        </button>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center text-sm font-medium text-slate-400">
        <span>Question {currentIdx + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>
      
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-indigo-600 h-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
        <h3 className="text-lg font-bold text-slate-800">{q.question}</h3>
        
        <div className="space-y-3">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={showExplanation}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ${
                showExplanation 
                  ? i === q.correctAnswer 
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : i === selectedOption 
                      ? 'border-red-500 bg-red-50 text-red-800'
                      : 'border-slate-100 text-slate-400 opacity-60'
                  : 'border-slate-100 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <span className="font-medium">{opt}</span>
              {showExplanation && i === q.correctAnswer && <i className="fas fa-check-circle"></i>}
              {showExplanation && i === selectedOption && i !== q.correctAnswer && <i className="fas fa-times-circle"></i>}
            </button>
          ))}
        </div>

        {showExplanation && (
          <div className={`p-4 rounded-xl text-sm leading-relaxed ${selectedOption === q.correctAnswer ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-50 text-amber-900'}`}>
            <p className="font-bold mb-1">{selectedOption === q.correctAnswer ? 'Correct!' : 'Incorrect'}</p>
            {q.explanation}
            <button 
              onClick={nextQuestion}
              className="mt-4 block w-full py-2 bg-white rounded-lg font-bold shadow-sm hover:shadow-md transition-shadow border"
            >
              {currentIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModule;
