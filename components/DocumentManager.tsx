
import React, { useState } from 'react';
import { Document } from '../types';
import { summarizeDocument } from '../services/geminiService';

interface DocumentManagerProps {
  documents: Document[];
  onAddDocument: (doc: Document) => void;
  onRemoveDocument: (id: string) => void;
}

const DocumentManager: React.FC<DocumentManagerProps> = ({ documents, onAddDocument, onRemoveDocument }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    // In a real app, we'd use a PDF parser. For this demo, we'll read text files or mock content
    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      const newDoc: Document = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        content: text || `Mock content for ${file.name}: Financial accounting standard board (FASB) updates for 2024. Includes balance sheet recognition criteria.`,
        type: 'text',
        uploadDate: new Date()
      };
      onAddDocument(newDoc);
      setIsUploading(false);
    };
    reader.readAsText(file);
  };

  const handleSummarize = async (content: string) => {
    setSummary("Summarizing...");
    const result = await summarizeDocument(content);
    setSummary(result);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <i className="fas fa-file-upload text-indigo-600"></i>
          Upload Study Materials
        </h3>
        <p className="text-sm text-slate-500 mb-4">Upload PDFs, Lecture Notes or Textbooks to train your AI.</p>
        
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <i className="fas fa-cloud-upload-alt text-3xl text-slate-400 mb-2"></i>
            <p className="mb-2 text-sm text-slate-500 font-medium">Click to upload or drag and drop</p>
            <p className="text-xs text-slate-400">TXT, MD, or PDF (Demo: TXT preferred)</p>
          </div>
          <input type="file" className="hidden" onChange={handleFileUpload} accept=".txt,.md,.pdf" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map(doc => (
          <div key={doc.id} className="bg-white p-4 rounded-xl shadow-sm border hover:border-indigo-200 transition-all group">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                  <i className="fas fa-file-alt"></i>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800 truncate max-w-[150px]">{doc.name}</h4>
                  <p className="text-[10px] text-slate-400">{doc.uploadDate.toLocaleDateString()}</p>
                </div>
              </div>
              <button 
                onClick={() => onRemoveDocument(doc.id)}
                className="text-slate-300 hover:text-red-500 transition-colors"
              >
                <i className="fas fa-times-circle"></i>
              </button>
            </div>
            <div className="flex gap-2 mt-4">
              <button 
                onClick={() => handleSummarize(doc.content)}
                className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-indigo-600 hover:text-white rounded-md transition-all font-medium text-slate-600"
              >
                Summarize
              </button>
              <button 
                className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-emerald-600 hover:text-white rounded-md transition-all font-medium text-slate-600"
              >
                View
              </button>
            </div>
          </div>
        ))}
        {documents.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400 border border-dashed rounded-xl">
            No documents uploaded yet.
          </div>
        )}
      </div>

      {summary && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 relative">
          <button 
            onClick={() => setSummary(null)}
            className="absolute top-4 right-4 text-indigo-300 hover:text-indigo-600"
          >
            <i className="fas fa-times"></i>
          </button>
          <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
            <i className="fas fa-magic"></i>
            Smart Summary
          </h4>
          <div className="text-sm text-indigo-800 whitespace-pre-wrap leading-relaxed">
            {summary}
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentManager;
