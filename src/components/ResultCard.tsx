import React from 'react';
import { CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { getTranslation } from '../constants';
import { motion } from 'motion/react';

interface ResultCardProps {
  result: {
    disease: string;
    confidence: number;
    treatment: string[];
  };
  language: string;
  onAskChatbot: (disease: string) => void;
}

export default function ResultCard({ result, language, onAskChatbot }: ResultCardProps) {
  const t = (key: string) => getTranslation(language, key);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100"
    >
      <div className="bg-emerald-600 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">{result.disease}</h3>
        <div className="flex items-center gap-2 text-emerald-50 opacity-90">
          <CheckCircle2 className="w-4 h-4" />
          <span>{t('confidence')}: {(result.confidence * 100).toFixed(1)}%</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h4 className="flex items-center gap-2 text-lg font-semibold text-emerald-900 mb-3">
            <AlertCircle className="w-5 h-5 text-emerald-600" />
            {t('treatment')}
          </h4>
          <ul className="space-y-3">
            {result.treatment.map((step, index) => (
              <li key={index} className="flex gap-3 text-emerald-800">
                <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => onAskChatbot(result.disease)}
          className="w-full flex items-center justify-center gap-3 bg-emerald-50 text-emerald-700 py-4 rounded-2xl font-bold hover:bg-emerald-100 transition-colors border border-emerald-200"
        >
          <MessageSquare className="w-5 h-5" />
          {t('askChatbot')}
        </button>
      </div>
    </motion.div>
  );
}
