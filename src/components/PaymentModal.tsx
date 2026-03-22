import { motion } from 'framer-motion';
import { X, CreditCard, ShieldCheck } from 'lucide-react';

interface PaymentModalProps {
  onClose: () => void;
}

export default function PaymentModal({ onClose }: PaymentModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="glass-card w-full max-w-md relative border-brand-red/30 shadow-[0_0_40px_rgba(239,68,68,0.15)]"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center mx-auto mb-4 text-brand-red shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <CreditCard className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">Payment Authorization</h3>
          <p className="text-gray-400 text-sm mt-2">Secure Gateway (Razorpay/Stripe)</p>
        </div>
        
        <div className="bg-black/50 border border-white/5 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
            <span className="text-gray-300">Resumex Boost</span>
            <span className="text-white font-mono">₹99</span>
          </div>
          <div className="flex justify-between items-center font-bold text-lg">
            <span className="text-brand-neon">Total Due</span>
            <span className="text-brand-neon font-mono text-glow-neon">₹99.00</span>
          </div>
        </div>
        
        <button 
          onClick={() => {
            alert('Pseudo-Payment Successful! Downloading Boosted Resume...');
            onClose();
          }}
          className="btn-neon w-full py-4 text-base tracking-widest flex items-center justify-center gap-2"
        >
          <ShieldCheck className="w-5 h-5" />
          CONFIRM TRANSACTION
        </button>
        
        <p className="text-center text-xs text-gray-500 mt-4 font-mono">
          ENDPOINT ENCRYPTED • SECURE CONNECTION
        </p>
      </motion.div>
    </div>
  );
}
