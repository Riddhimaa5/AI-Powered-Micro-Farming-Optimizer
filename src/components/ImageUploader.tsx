import React, { useState } from 'react';
import { Camera, Upload, Loader2, X, Image as ImageIcon } from 'lucide-react';
import { getTranslation } from '../constants';
import { compressImage } from '../utils';
import { motion, AnimatePresence } from 'motion/react';

interface ImageUploaderProps {
  language: string;
  onResult: (result: any) => void;
}

export default function ImageUploader({ language, onResult }: ImageUploaderProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const t = (key: string) => getTranslation(language, key);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onload = (event) => setSelectedImage(event.target?.result as string);
    reader.readAsDataURL(file);

    // Compress and Upload
    setIsUploading(true);
    try {
      const compressedBlob = await compressImage(file);
      const formData = new FormData();
      formData.append('image', compressedBlob, 'leaf.jpg');

      const response = await fetch('/detect-disease', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      onResult(data);
    } catch (error) {
      console.error('Upload error:', error);
      alert(t('uploadError'));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {!selectedImage ? (
          <motion.div
            key="selector"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 gap-4"
          >
            <label className="flex flex-col items-center justify-center gap-4 p-12 bg-white border-4 border-dashed border-emerald-100 rounded-[40px] cursor-pointer hover:bg-emerald-50 transition-colors group">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Camera className="w-10 h-10" />
              </div>
              <div className="text-center">
                <span className="block text-xl font-bold text-emerald-900">{t('takePhoto')}</span>
                <span className="text-emerald-600 opacity-60">{t('browseGallery')}</span>
              </div>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-white rounded-[40px] overflow-hidden shadow-2xl border-4 border-white"
          >
            <img src={selectedImage} alt="Preview" className="w-full aspect-square object-cover" />
            
            {isUploading && (
              <div className="absolute inset-0 bg-emerald-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6 text-center">
                <Loader2 className="w-12 h-12 animate-spin mb-4" />
                <h3 className="text-2xl font-bold mb-2">{t('processing')}</h3>
                <p className="opacity-80">{t('analyzing')}</p>
              </div>
            )}

            {!isUploading && (
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
