import React from 'react';
import { Sprout, Camera, MessageSquare, ChevronRight } from 'lucide-react';
import { getTranslation } from '../constants';
import LanguageSelector from '../components/LanguageSelector';
import { motion } from 'motion/react';

interface HomeProps {
  language: string;
  onLanguageChange: (lang: string) => void;
  onNavigate: (page: 'upload' | 'chat') => void;
}

export default function Home({ language, onLanguageChange, onNavigate }: HomeProps) {
  const t = (key: string) => getTranslation(language, key);

  return (
    <div className="min-h-screen bg-[#F8FAF8] flex flex-col">
      {/* Hero Section */}
      <div className="bg-emerald-600 pt-12 pb-20 px-6 rounded-b-[60px] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400/20 rounded-full -ml-20 -mb-20 blur-2xl" />
        
        <div className="relative z-10 flex flex-col items-center text-center text-white">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mb-6 shadow-inner">
            <Sprout className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-black mb-2 tracking-tight">{t('title')}</h1>
          <p className="text-emerald-100 text-lg font-medium opacity-90">{t('subtitle')}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-10 flex-1 space-y-6 pb-12 max-w-5xl mx-auto w-full">
        <LanguageSelector currentLanguage={language} onLanguageChange={onLanguageChange} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('upload')}
            className="group relative flex items-center gap-6 p-8 bg-white rounded-[40px] shadow-xl shadow-emerald-900/5 border border-emerald-50 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
            <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 relative z-10">
              <Camera className="w-8 h-8" />
            </div>
            <div className="text-left relative z-10">
              <h3 className="text-2xl font-black text-emerald-900 leading-tight">{t('detectDisease')}</h3>
              <p className="text-emerald-600 font-medium opacity-70">{t('scanNow')}</p>
            </div>
            <ChevronRight className="ml-auto w-6 h-6 text-emerald-300 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('chat')}
            className="group relative flex items-center gap-6 p-8 bg-white rounded-[40px] shadow-xl shadow-emerald-900/5 border border-emerald-50 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
            <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 relative z-10">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div className="text-left relative z-10">
              <h3 className="text-2xl font-black text-slate-800 leading-tight">{t('askChatbot')}</h3>
              <p className="text-blue-600 font-medium opacity-70">{t('expertAdvice')}</p>
            </div>
            <ChevronRight className="ml-auto w-6 h-6 text-slate-300 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Info Cards */}
        <div className="bg-emerald-900 text-white p-8 rounded-[40px] shadow-2xl relative overflow-hidden md:col-span-2">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
          <h4 className="text-xl font-bold mb-2">{t('proTip')}</h4>
          <p className="text-emerald-100 opacity-80 leading-relaxed">
            {t('proTipText')}
          </p>
        </div>
      </div>
    </div>
  );
}
