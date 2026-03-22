import { motion } from 'framer-motion';
import { Archive, Download, Eye, FileText, Trash2, ShieldCheck, Clock } from 'lucide-react';

const mockResumes = [
  { id: 1, name: 'Frontend_Lead_v3_Boosted.pdf', date: '2026-03-21', score: 98, status: 'Unlocked' },
  { id: 2, name: 'Fullstack_Dev_Initial_Draft.pdf', date: '2026-03-15', score: 92, status: 'Unlocked' },
  { id: 3, name: 'Senior_Engineer_Tailored.pdf', date: '2026-02-28', score: 95, status: 'Locked' },
];

export default function VaultView() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 flex items-center gap-4"
      >
        <div className="w-16 h-16 rounded-2xl bg-brand-neon/10 border border-brand-neon/30 flex items-center justify-center shadow-[0_0_20px_rgba(74,222,128,0.15)] text-brand-neon">
          <Archive className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-4xl font-black text-white tracking-widest uppercase text-glow">
            Data Vault
          </h2>
          <p className="text-brand-neon font-mono text-sm tracking-widest opacity-80 mt-1">
            SECURE REPOSITORY
          </p>
        </div>
      </motion.div>

      <div className="grid gap-4 relative z-20">
        {mockResumes.map((resume, index) => (
          <motion.div
            key={resume.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card hover:border-brand-neon/30 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className={`p-3 rounded-lg ${resume.status === 'Unlocked' ? 'bg-brand-neon/20 text-brand-neon shadow-[0_0_15px_rgba(74,222,128,0.2)]' : 'bg-brand-red/20 text-brand-red shadow-[0_0_15px_rgba(239,68,68,0.2)]'}`}>
                {resume.status === 'Unlocked' ? <ShieldCheck className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-neon transition-colors">
                  {resume.name}
                </h3>
                <div className="flex items-center gap-4 text-xs font-mono text-gray-400 mt-1">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {resume.date}</span>
                  <span className="text-brand-neon/80">ATS MATCH: {resume.score}%</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-brand-neon hover:bg-brand-neon/10 hover:border-brand-neon/30 transition-all" title="Preview">
                <Eye className="w-5 h-5" />
              </button>
              {resume.status === 'Unlocked' ? (
                <button className="p-2 rounded-lg bg-brand-neon/10 border border-brand-neon/30 text-brand-neon hover:bg-brand-neon hover:text-black transition-all shadow-[0_0_10px_rgba(74,222,128,0.2)] hover:shadow-[0_0_20px_rgba(74,222,128,0.5)]" title="Download payload">
                  <Download className="w-5 h-5" />
                </button>
              ) : (
                <button className="px-4 py-2 rounded-lg bg-brand-red/10 border border-brand-red/30 text-brand-red hover:bg-brand-red hover:text-white transition-all shadow-[0_0_10px_rgba(239,68,68,0.2)] hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]" title="Locked">
                  <span className="font-bold text-xs uppercase text-glow-red">Unlock / ₹99</span>
                </button>
              )}
              <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-brand-red hover:bg-brand-red/10 hover:border-brand-red/30 transition-all ml-2" title="Delete record">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
        
        {mockResumes.length === 0 && (
          <div className="text-center py-20 text-gray-500 font-mono">
            VAULT IS EMPTY. NO DATA RETRIEVED.
          </div>
        )}
      </div>
    </div>
  );
}
