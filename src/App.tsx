import React, { useState } from 'react';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Chatbot from './components/Chatbot';
import { motion, AnimatePresence } from 'motion/react';

type Page = 'home' | 'upload' | 'chat';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState('en');
  const [initialChatTopic, setInitialChatTopic] = useState<string | undefined>();

  const handleNavigate = (page: Page, topic?: string) => {
    setInitialChatTopic(topic);
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full"
          >
            <Home
              language={language}
              onLanguageChange={setLanguage}
              onNavigate={(p) => handleNavigate(p)}
            />
          </motion.div>
        )}

        {currentPage === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="h-full"
          >
            <Upload
              language={language}
              onBack={() => handleNavigate('home')}
              onAskChatbot={(topic) => handleNavigate('chat', topic)}
            />
          </motion.div>
        )}

        {currentPage === 'chat' && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-50 bg-white"
          >
            <div className="max-w-4xl mx-auto h-full shadow-2xl">
              <Chatbot
                language={language}
                initialMessage={initialChatTopic}
                onBack={() => handleNavigate('home')}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
