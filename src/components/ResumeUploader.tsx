import React, { useState } from 'react';
import { Upload, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ResumeUploaderProps {
  onEnhance: (text: string) => void;
  isProcessing: boolean;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onEnhance, isProcessing }) => {
  const [inputText, setInputText] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleEnhance = () => {
    if (inputText.trim()) {
      onEnhance(inputText);
    }
  };

  return (
    <div className="glass-card p-8 border-brand-neon/20 shadow-[0_0_50px_rgba(34,211,238,0.05)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-brand-neon/10 flex items-center justify-center text-brand-neon">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">AI Resume Enhancer</h2>
          <p className="text-gray-400 text-sm italic">Upload or paste your current resume to boost its ATS score</p>
        </div>
      </div>

      <div className="space-y-4">
        <div 
          className={`relative group transition-all duration-300 ${
            isDragging ? 'scale-[1.01]' : ''
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) {
              // For now, we'll just alert that file parsing is coming soon
              // and encourage pasting for immediate results.
              alert("File parsing is being optimized. Please paste your resume text for the best AI enhancement experience!");
            }
          }}
        >
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your resume content here (Experience, Skills, Education...)"
            className="w-full h-64 bg-black/40 border-2 border-dashed border-white/10 rounded-xl p-6 text-gray-300 focus:border-brand-neon/50 focus:ring-1 focus:ring-brand-neon/30 outline-none transition-all resize-none font-mono text-sm leading-relaxed"
          />
          
          <AnimatePresence>
            {!inputText && !isDragging && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-gray-500"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm">Drag resume file or paste text</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
            <CheckCircle2 className="w-3 h-3 text-brand-neon" />
            <span>ATS OPTIMIZATION ENABLED</span>
          </div>
          
          <button
            onClick={handleEnhance}
            disabled={!inputText.trim() || isProcessing}
            className={`btn-neon px-8 py-3 flex items-center gap-2 ${
              isProcessing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>ANALYZING...</span>
              </div>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>ENHANCE WITH AI</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'ATS Readiness', value: 'Verified', color: 'text-brand-neon' },
          { label: 'Neural Keywords', value: 'Optimized', color: 'text-brand-neon' },
          { label: 'Structure', value: 'ATS-Pure', color: 'text-brand-neon' }
        ].map((stat, i) => (
          <div key={i} className="bg-white/5 rounded-lg p-3 text-center border border-white/5">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className={`text-lg font-bold font-mono ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
