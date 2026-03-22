import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Sparkles, CheckCircle2, Lock, Download, RefreshCw } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

import PaymentModal from './PaymentModal';
import { ResumeTemplate } from './ResumeTemplate';
import { ResumeForm } from './ResumeForm';
import { ResumeUploader } from './ResumeUploader';
import type { ResumeData } from '../types/resume';
import { initialResumeState } from '../types/resume';

const generateMockResume = (data: ResumeData): ResumeData => {
  const keywords = ['Architected', 'Engineered', 'Optimized', 'Spearheaded', 'Orchestrated'];
  
  const mockOptimizeText = (text: string) => {
    if (!text) return text;
    // Aggressively strip fake metrics and the specific strings the user disliked
    const cleaned = text
      .replace(/increasing overall efficiency by \d+%/gi, '')
      .replace(/,\s*increasing overall efficiency/gi, '')
      .replace(/efficiency by \d+%/gi, '')
      .replace(/\d+%/g, '')
      .replace(/efficiency/gi, 'performance'); // Professional alternative

    const bullets = cleaned.split(/[,\.\n]/).filter(s => s.trim().length > 5);
    if (bullets.length === 0) return '• Spearheaded digital transformation initiatives.\n• Engineered scalable solutions.';
    return bullets.map((bullet, i) => {
      const actionVerb = keywords[i % keywords.length];
      return `• ${actionVerb} ${bullet.trim().toLowerCase().replace(/^[•\-\*]\s*/, '').replace(/^i /i, '')}.`;
    }).join('\n');
  };

  return {
    ...data,
    summary: mockOptimizeText(data.summary) || data.summary,
    experience: data.experience.map(exp => ({
      ...exp,
      responsibilities: mockOptimizeText(exp.responsibilities) || exp.responsibilities
    }))
  };
};

const generateAIOptimizedResume = async (data: ResumeData, apiKey: string): Promise<ResumeData> => {
  const systemPrompt = `System Role: You are an expert Resume Optimizer and ATS Specialist.
Task: Transform the provided raw resume JSON data into a high-impact, professional, and ATS-optimized profile.
Constraints:
- Optimize ONLY the 'summary' string and 'responsibilities' strings inside the 'experience' array.
- Focus on clear, professional language using action verbs.
- Do NOT add fabricated metrics (like "increased efficiency by 30%") unless they are already present in the source text.
- Responsibilities MUST be returned as a single string with each point separated by newlines, using bullet characters (•).
- Do NOT alter any other fields (names, dates, companies, ids, education).
- Output MUST be exactly the same JSON structure as the input.
- Return ONLY valid JSON format.`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        response_format: { type: "json_object" },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Current Resume Data JSON:\n${JSON.stringify(data, null, 2)}` }
        ],
        temperature: 0.7,
      })
    });

    if (!response.ok) throw new Error('API request failed');
    const jsonResponse = await response.json();
    return JSON.parse(jsonResponse.choices[0].message.content) as ResumeData;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export default function BoosterView() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeState);
  const [isBoosting, setIsBoosting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [generatedResume, setGeneratedResume] = useState<ResumeData | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<'form' | 'enhance'>('form');
  const [selectedTemplate, setSelectedTemplate] = useState<'modern-sidebar' | 'classic-ats' | 'modern-executive'>('modern-sidebar');
  
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('resumex_openai_key') || '');
  const [showApiModal, setShowApiModal] = useState(false);

  const handleBoost = async () => {
    // If no API key was configured yet
    if (!apiKey) {
      setShowApiModal(true);
      return;
    }
    
    if (apiKey === 'DEMO') {
      setIsBoosting(true);
      setTimeout(() => {
        setGeneratedResume(generateMockResume(resumeData));
        setIsBoosting(false);
        setShowResult(true);
      }, 2500);
      return;
    }
    
    setIsBoosting(true);
    try {
      const result = await generateAIOptimizedResume(resumeData, apiKey);
      setGeneratedResume(result);
      setShowResult(true);
    } catch (err) {
      console.warn("API Key failed. Falling back to DEMO Mode.");
      setGeneratedResume(generateMockResume(resumeData));
      setShowResult(true);
    } finally {
      setIsBoosting(false);
    }
  };

  const handleEnhance = async (text: string) => {
    setIsBoosting(true);
    // Simulate AI extraction and enhancement
    setTimeout(() => {
      const enhanced = generateMockResume({
        ...initialResumeState,
        fullName: "ENHANCED FROM UPLOAD",
        summary: text,
      });
      setGeneratedResume(enhanced);
      setIsBoosting(false);
      setShowResult(true);
    }, 3000);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    setIsUnlocked(true);
  };

  const handleReset = () => {
    setShowResult(false);
    setIsUnlocked(false);
    setGeneratedResume(null);
  };

  const handleDownloadPDF = async () => {
    if (!isUnlocked) {
      setShowPayment(true);
      return;
    }
    const element = document.getElementById('resume-pdf-template');
    if (!element) return;
    
    try {
      const parent = element.parentElement;
      // Temporarily ensure visibility and size for capture
      if (parent) { 
        parent.style.setProperty('width', '850px', 'important');
        parent.style.setProperty('height', '1100px', 'important');
        parent.style.setProperty('overflow', 'visible', 'important');
        parent.style.setProperty('position', 'relative', 'important');
        parent.style.setProperty('opacity', '1', 'important');
        parent.style.setProperty('display', 'block', 'important');
        parent.style.setProperty('transform', 'none', 'important');
        parent.style.setProperty('scale', '1', 'important');
        parent.style.setProperty('margin', '0', 'important');
      }
      
      const canvas = await html2canvas(element, { 
        scale: 2, 
        useCORS: true, 
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 850,
        windowHeight: 1100
      });
      
      // Restore previous state
      if (parent) { 
        parent.style.width = ''; 
        parent.style.height = ''; 
        parent.style.overflow = '';
        parent.style.position = '';
        parent.style.opacity = '';
        parent.style.display = '';
        parent.style.transform = '';
        parent.style.scale = '';
        parent.style.margin = '';
      }
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const doc = new jsPDF({ 
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = doc.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      // Open in new tab
      const pdfBlob = doc.output('blob');
      const pdfUrl = URL.createObjectURL(pdfBlob);
      window.open(pdfUrl, '_blank');
      
      // Also download
      doc.save("Resumex_Optimized_Payload.pdf");
    } catch (err) {
      console.error("PDF generation failed", err);
      alert("There was an issue generating the PDF.");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-neon/10 border border-brand-neon/30 text-brand-neon text-sm font-medium">
            <Sparkles className="w-4 h-4" /> Resumex v2.0 Neural Engine
          </div>
          <button onClick={() => setShowApiModal(true)} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all text-xs font-medium cursor-pointer">
            <Lock className="w-3 h-3" /> API Key ({apiKey === 'DEMO' || !apiKey ? 'Demo Mode' : 'Configured'})
          </button>
        </div>
        <h2 className="text-5xl font-black mb-4 text-white text-glow">
          ELEVATE YOUR <span className="text-brand-neon">TRAJECTORY</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Input your credentials carefully. Our Resumex ATS algorithm will lift your profile into the top 1%.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div key="input-stage" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <div className="flex gap-4 mb-8">
              <button 
                onClick={() => setActiveTab('form')}
                className={`flex-1 py-4 rounded-xl border-2 transition-all font-bold tracking-widest text-xs ${
                  activeTab === 'form' 
                    ? 'bg-brand-neon/10 border-brand-neon/50 text-brand-neon shadow-[0_0_20px_rgba(34,211,238,0.1)]' 
                    : 'bg-white/5 border-white/5 text-gray-500 hover:text-white'
                }`}
              >
                MANUAL INPUT
              </button>
              <button 
                onClick={() => setActiveTab('enhance')}
                className={`flex-1 py-4 rounded-xl border-2 transition-all font-bold tracking-widest text-xs ${
                  activeTab === 'enhance' 
                    ? 'bg-brand-neon/10 border-brand-neon/50 text-brand-neon shadow-[0_0_20px_rgba(34,211,238,0.1)]' 
                    : 'bg-white/5 border-white/5 text-gray-500 hover:text-white'
                }`}
              >
                AI ENHANCE (UPLOAD)
              </button>
            </div>

            <div className="mb-8">
              <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] mb-3 font-bold">Select Visual Architecture</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button 
                  onClick={() => setSelectedTemplate('modern-sidebar')}
                  className={`p-4 rounded-xl border transition-all text-left ${
                    selectedTemplate === 'modern-sidebar' 
                      ? 'bg-brand-neon/5 border-brand-neon/30 ring-1 ring-brand-neon/20' 
                      : 'bg-white/5 border-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <p className="text-white text-xs font-bold mb-1 italic">Modern Sidebar</p>
                  <p className="text-[10px] text-gray-500">Dual-column impact</p>
                </button>
                <button 
                  onClick={() => setSelectedTemplate('classic-ats')}
                  className={`p-4 rounded-xl border transition-all text-left ${
                    selectedTemplate === 'classic-ats' 
                      ? 'bg-brand-neon/5 border-brand-neon/30 ring-1 ring-brand-neon/20' 
                      : 'bg-white/5 border-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <p className="text-white text-xs font-bold mb-1 italic">Classic ATS</p>
                  <p className="text-[10px] text-gray-500">Clean readability</p>
                </button>
                <button 
                  onClick={() => setSelectedTemplate('modern-executive')}
                  className={`p-4 rounded-xl border transition-all text-left ${
                    selectedTemplate === 'modern-executive' 
                      ? 'bg-brand-neon/5 border-brand-neon/30 ring-1 ring-brand-neon/20' 
                      : 'bg-white/5 border-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <p className="text-white text-xs font-bold mb-1 italic">Modern Executive</p>
                  <p className="text-[10px] text-gray-500">Balanced & bold</p>
                </button>
              </div>
            </div>

            <div className="glass-card relative">
              {activeTab === 'form' ? (
                <>
                  <ResumeForm data={resumeData} onChange={setResumeData} />
                  <div className="mt-8 flex justify-end border-t border-white/10 pt-6">
                    <button
                      onClick={handleBoost}
                      disabled={isBoosting}
                      className={`btn-neon w-full sm:w-auto flex items-center justify-center gap-2 ${isBoosting ? 'animate-pulse opacity-80 cursor-not-allowed' : ''}`}
                    >
                      {isBoosting ? (
                        <><RefreshCw className="w-5 h-5 animate-spin" /> Synthesizing...</>
                      ) : (
                        <><Zap className="w-5 h-5" /> INITIATE RESUMEX BOOST</>
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <ResumeUploader onEnhance={handleEnhance} isProcessing={isBoosting} />
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div key="result-stage" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card flex flex-col items-center justify-center text-center p-12">
            <div className="w-16 h-16 rounded-full bg-brand-neon/20 border border-brand-neon/50 flex items-center justify-center text-brand-neon mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">Synthesis Complete</h3>
            <p className="text-gray-400 font-mono mb-8 max-w-sm">
              Your resume layout and AI content have converged perfectly. The optimized payload is ready securely.
            </p>

            <div className="flex gap-4">
              {!isUnlocked ? (
                <button onClick={() => setShowPayment(true)} className="btn-red flex items-center gap-2">
                  <Lock className="w-5 h-5" /> UNLOCK FOR ₹99
                </button>
              ) : (
                <div className="flex gap-4">
                  <button onClick={handleDownloadPDF} className="btn-neon flex items-center gap-2">
                    <Download className="w-5 h-5" /> DOWNLOAD PDF
                  </button>
                  <button onClick={handleReset} className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all text-sm font-bold flex items-center gap-2">
                     <RefreshCw className="w-4 h-4" /> START OVER
                  </button>
                </div>
              )}
            </div>
            
            {!isUnlocked && (
               <button onClick={handleReset} className="mt-6 text-sm text-gray-500 hover:text-white underline">
                 Wait, I want to edit my data
               </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <ResumeTemplate data={generatedResume} templateId={selectedTemplate} />
      
      {showPayment && <PaymentModal onClose={handlePaymentSuccess} />}
      
      {showApiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card max-w-md w-full relative">
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><Lock className="w-6 h-6 text-brand-neon" /> API Key Config</h3>
            <p className="text-gray-400 text-sm mb-4">Resumex Neural Engine requires an OpenAI API key to access the language model.</p>
            <p className="text-brand-neon/80 text-xs mb-6 font-medium">*If you don't have one, just click "USE DEMO MODE" to run local simulations.</p>
            <input type="password" placeholder="sk-..." value={apiKey === 'DEMO' ? '' : apiKey} onChange={(e) => setApiKey(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-brand-neon mb-6 font-mono text-sm" />
            <div className="flex justify-between items-center gap-3">
              <button onClick={() => { localStorage.setItem('resumex_openai_key', 'DEMO'); setApiKey('DEMO'); setShowApiModal(false); }} className="px-4 py-2 text-brand-neon/80 hover:text-brand-neon bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold tracking-wider">USE DEMO MODE</button>
              <div className="flex gap-2">
                <button onClick={() => setShowApiModal(false)} className="px-4 py-2 text-gray-400 hover:text-white text-sm font-bold tracking-wider">CANCEL</button>
                <button onClick={() => { localStorage.setItem('resumex_openai_key', apiKey || 'DEMO'); setApiKey(apiKey || 'DEMO'); setShowApiModal(false); }} className="btn-neon text-sm px-4 py-2">SAVE</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
