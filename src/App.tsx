import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, LayoutDashboard, Upload, Menu, X, ChevronRight } from 'lucide-react';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import UploadPrescription from './pages/UploadPrescription';
import Results from './pages/Results';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 h-16 flex items-center">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
            <Activity size={24} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tighter uppercase">
            Med<span className="text-blue-600">Script</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/dashboard" className="text-slate-500 hover:text-blue-600 text-sm font-bold uppercase tracking-wider transition-colors">
            Recent Scans
          </Link>
          <Link to="/upload" className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center gap-2">
            <Plus size={16} /> New Upload
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 w-full bg-white border-b border-slate-200 p-4 flex flex-col gap-4 shadow-xl md:hidden"
          >
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-700 font-bold uppercase text-xs tracking-widest">
              Recent Scans
            </Link>
            <Link to="/upload" onClick={() => setIsOpen(false)} className="flex items-center gap-3 p-3 rounded-lg bg-blue-600 text-white font-bold uppercase text-xs tracking-widest">
               New Prescription
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Plus = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
        <Navbar />
        <main className="pt-16 pb-12">
          <Routes>
            <Route path="/" element={<Landing user={null} />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<UploadPrescription />} />
            <Route path="/results" element={<Results />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        
        <footer className="py-8 bg-white border-t border-slate-200">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Activity size={20} className="text-blue-600" />
              <span className="font-bold text-slate-800 uppercase tracking-tighter">MedScript AI</span>
            </div>
            <p className="label-caps text-[9px]">
              © 2026 MedScript AI. Educational Prototype. Always consult a real doctor.
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
