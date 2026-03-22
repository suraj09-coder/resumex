import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BoosterView from './components/BoosterView';
import VaultView from './components/VaultView';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col pt-20 relative overflow-hidden">
        {/* Abstract background graphics */}
        <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-neon/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[150px] pointer-events-none"></div>
        
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 relative z-10 w-full max-w-6xl">
          <Routes>
            <Route path="/" element={<BoosterView />} />
            <Route path="/vault" element={<VaultView />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
