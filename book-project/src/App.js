import React from 'react';
import Navbar from './components/Navbar';
import ChapterPage from './components/ChapterPage';
import TranslatorButton from './components/TranslatorButton';
import PersonalizeButton from './components/PersonalizeButton';
import RAGChatWidget from './components/RAGChatWidget';

function App() {
  return (
    <div className="charcoal-bg min-h-screen">
      <Navbar />
      <ChapterPage />
      <RAGChatWidget />
      
      {/* Top-right corner buttons */}
      <div className="fixed top-4 right-4 z-50 flex space-x-3">
        <TranslatorButton />
        <PersonalizeButton />
      </div>
    </div>
  );
}

export default App;