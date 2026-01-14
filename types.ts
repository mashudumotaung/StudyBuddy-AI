
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Document {
  id: string;
  name: string;
  content: string;
  type: 'pdf' | 'text' | 'note';
  uploadDate: Date;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export enum AppView {
  CHAT = 'CHAT',
  DOCUMENTS = 'DOCUMENTS',
  QUIZ = 'QUIZ'
}
