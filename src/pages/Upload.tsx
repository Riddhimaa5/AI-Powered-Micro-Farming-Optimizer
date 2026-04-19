import React, { useState } from 'react';
import { ArrowLeft, Sprout } from 'lucide-react';
import { getTranslation } from '../constants';
import ImageUploader from '../components/ImageUploader';
import ResultCard from '../components/ResultCard';
import { motion, AnimatePresence } from 'motion/react';

interface UploadProps {
  language: string;
  onBack: () => void;
  onAskChatbot: (disease: string) => void;
}

export default function Upload({ language, onBack, onAskChatbot }: UploadProps) {
  const [result, setResult] = useState<any>(null);
  const t = (key: string) => getTranslation(language, key);

  return (
    <div className="min-h-screen bg-[#F8FAF8] flex flex-col">
      {/* Header */}
      <div className="bg-white p-6 flex items-center gap-4 sticky top-0 z-20 border-b border-emerald-50">
        <button onClick={onBack} className="p-2 hover:bg-emerald-50 rounded-2xl transition-colors text-emerald-900">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-black text-emerald-900">{t('detectDisease')}</h2>
      </div>

      <div className="p-6 flex-1 max-w-4xl mx-auto w-full space-y-8">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="uploader"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sprout className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-900">{t('uploadImage')}</h3>
                <p className="text-emerald-600 opacity-70">{t('analyzeSub')}</p>
              </div>

              <ImageUploader language={language} onResult={setResult} />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-emerald-900">{t('results')}</h3>
                <button
                  onClick={() => setResult(null)}
                  className="text-emerald-600 font-bold text-sm bg-emerald-50 px-4 py-2 rounded-xl"
                >
                  {t('tryAgain')}
                </button>
              </div>
              
              <ResultCard
                result={result}
                language={language}
                onAskChatbot={onAskChatbot}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
