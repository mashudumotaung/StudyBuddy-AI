
import React, { useState } from 'react';
import { AppView, Document } from './types';
import ChatInterface from './components/ChatInterface';
import DocumentManager from './components/DocumentManager';
import QuizModule from './components/QuizModule';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.CHAT);
  const [documents, setDocuments] = useState<Document[]>([]);

  const addDocument = (doc: Document) => {
    setDocuments(prev => [...prev, doc]);
  };

  const removeDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation Header */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <i className="fas fa-calculator"></i>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-800">
                AccounMate AI
              </span>
            </div>
            
            <div className="hidden md:flex gap-1">
              {[
                { id: AppView.CHAT, icon: 'fa-comments', label: 'Chat' },
                { id: AppView.DOCUMENTS, icon: 'fa-book', label: 'Library' },
                { id: AppView.QUIZ, icon: 'fa-lightbulb', label: 'Quiz' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${
                    view === item.id 
                      ? 'bg-indigo-50 text-indigo-700' 
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <i className={`fas ${item.icon}`}></i>
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-semibold">CPA Ready</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-full min-h-[calc(100vh-160px)]">
          
          {/* Sidebar Info (Hidden on mobile) */}
          <aside className="hidden lg:block space-y-6">
            <div className="bg-white p-5 rounded-xl shadow-sm border">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Study Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Docs Indexed</span>
                  <span className="text-sm font-bold text-slate-800">{documents.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Concepts Learnt</span>
                  <span className="text-sm font-bold text-slate-800">12</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full">
                  <div className="bg-indigo-600 h-full w-[45%] rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-5 rounded-xl text-white shadow-lg">
              <h4 className="font-bold mb-2">Exam Countdown</h4>
              <p className="text-xs opacity-80 mb-4">Financial Reporting & Analysis</p>
              <div className="text-2xl font-black tabular-nums">14:02:44:12</div>
              <p className="text-[10px] mt-2 italic">Days / Hours / Min / Sec</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">Quick Tips</h3>
              <ul className="text-xs text-slate-500 space-y-3">
                <li className="flex gap-2">
                  <i className="fas fa-check text-indigo-500"></i>
                  Summarize notes right after uploading.
                </li>
                <li className="flex gap-2">
                  <i className="fas fa-check text-indigo-500"></i>
                  Ask AccounMate to "Explain like I'm 5".
                </li>
                <li className="flex gap-2">
                  <i className="fas fa-check text-indigo-500"></i>
                  Use Quiz mode daily to build memory.
                </li>
              </ul>
            </div>
          </aside>

          {/* Dynamic Content Panel */}
          <section className="lg:col-span-3">
            {view === AppView.CHAT && <ChatInterface documents={documents} />}
            {view === AppView.DOCUMENTS && (
              <DocumentManager 
                documents={documents} 
                onAddDocument={addDocument} 
                onRemoveDocument={removeDocument} 
              />
            )}
            {view === AppView.QUIZ && <QuizModule documents={documents} />}
          </section>
        </div>
      </main>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-3 z-50">
        {[
          { id: AppView.CHAT, icon: 'fa-comments' },
          { id: AppView.DOCUMENTS, icon: 'fa-book' },
          { id: AppView.QUIZ, icon: 'fa-lightbulb' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center gap-1 ${view === item.id ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <i className={`fas ${item.icon} text-lg`}></i>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
