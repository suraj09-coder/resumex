import { Link, useLocation } from 'react-router-dom';
import { Rocket, Archive } from 'lucide-react';
import clsx from 'clsx';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-white/5 shadow-2xl backdrop-blur-xl">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-neon/20 to-transparent flex items-center justify-center border border-brand-neon/30 group-hover:border-brand-neon/60 transition-all shadow-[0_0_15px_rgba(74,222,128,0.15)] group-hover:shadow-[0_0_25px_rgba(74,222,128,0.3)]">
            <Rocket className="w-6 h-6 text-brand-neon group-hover:-translate-y-1 transition-transform duration-300 ease-out" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-white group-hover:text-glow-neon transition-all leading-none m-0">
              RESUMEX
            </h1>
          </div>
        </Link>
        <div className="flex items-center gap-2 p-1 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Link
            to="/"
            className={clsx(
              "px-5 py-2.5 rounded-lg font-medium transition-all duration-300 text-sm",
              location.pathname === '/' 
                ? "text-black bg-brand-neon shadow-[0_0_15px_rgba(74,222,128,0.4)]" 
                : "text-gray-400 hover:text-white hover:bg-white/10"
            )}
          >
            Booster
          </Link>
          <Link
            to="/vault"
            className={clsx(
              "px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all duration-300 text-sm",
              location.pathname === '/vault' 
                ? "text-black bg-brand-neon shadow-[0_0_15px_rgba(74,222,128,0.4)]" 
                : "text-gray-400 hover:text-white hover:bg-white/10"
            )}
          >
            <Archive className="w-4 h-4" />
            Vault
          </Link>
        </div>
      </div>
    </nav>
  );
}
