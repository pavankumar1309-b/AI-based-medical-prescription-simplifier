import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { speakText, PrescriptionAnalysis } from '../services/geminiService';
import { 
  Activity, Pill, Clock, Info, ShieldCheck, Download, 
  Volume2, ChevronLeft, Calendar, User as UserIcon, 
  AlertCircle, ChevronRight, HeartPulse, Sparkles, Zap
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';

export default function Results() {
  const { id } = useParams();
  const [data, setData] = useState<PrescriptionAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const stored = sessionStorage.getItem('last_result');
      if (stored) {
        setData(JSON.parse(stored));
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  const generatePDF = () => {
    if (!data) return;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("MediSimpl: Simplified Prescription", 20, 20);
    doc.setFontSize(14);
    doc.text(`Patient: ${data.patientName || 'N/A'}`, 20, 35);
    doc.text(`Date: ${data.date || 'N/A'}`, 20, 42);
    
    doc.setFontSize(16);
    doc.text("Summary:", 20, 55);
    doc.setFontSize(12);
    const summaryLines = doc.splitTextToSize(data.simplifiedSummary, 170);
    doc.text(summaryLines, 20, 62);

    let y = 80;
    doc.setFontSize(16);
    doc.text("Medicines:", 20, y);
    y += 10;
    data.medicines.forEach((m) => {
      doc.setFontSize(12);
      doc.text(`• ${m.name} (${m.dosage})`, 25, y);
      y += 7;
      doc.setFontSize(10);
      doc.text(`  Timing: ${m.timing}`, 25, y);
      y += 5;
      doc.text(`  Purpose: ${m.purpose}`, 25, y);
      y += 10;
      if (y > 270) { doc.addPage(); y = 20; }
    });

    doc.save(`Prescription_Simply_${id}.pdf`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 gap-6 p-4">
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <Activity size={64} className="text-blue-600" />
        </motion.div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Finalizing Your Guide...</h2>
          <p className="text-gray-500">Extracting details and simplifying terms.</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mx-auto px-4 text-center py-24">
        <AlertCircle size={64} className="mx-auto text-red-400 mb-6" />
        <h2 className="text-2xl font-bold mb-4">Prescription Not Found</h2>
        <Link to="/dashboard" className="text-blue-600 font-bold underline">Go back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-8 group transition-all">
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Records
      </Link>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left Column: Big Summary & Patient Info */}
        <div className="lg:col-span-8 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200 shrink-0">
                  <Activity size={32} />
                </div>
                <div>
                  <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none mb-2">
                    {data.patientName || 'Medical Record'}
                  </h1>
                  <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest mt-3">
                    <span className="flex items-center gap-1.5 border border-slate-100 px-2 py-0.5 rounded-md"><Calendar size={12} /> {data.date || 'OCT 24, 2023'}</span>
                    <span className="flex items-center gap-1.5 border border-blue-100 bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md"><Sparkles size={12} /> AI EXTRACTED</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => speakText(data.simplifiedSummary)}
                  className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
                >
                  Listen
                </button>
                <button 
                  onClick={generatePDF}
                  className="px-4 py-2 border border-slate-200 rounded-xl bg-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
                >
                  PDF Export
                </button>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-6 uppercase">
                Guide <span className="text-blue-600">Summary</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">
                {data.simplifiedSummary}
              </p>
            </div>

            <div className="space-y-8">
              <h2 className="label-caps">Detailed Medicine Regimen</h2>
              <div className="grid gap-6">
                {data.medicines.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-slate-50 border border-slate-100 rounded-2xl hover:border-blue-200 transition-all group"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex gap-6">
                         <div className="w-14 h-14 bg-white border border-slate-200 text-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                           <Pill size={28} />
                         </div>
                         <div>
                            <h4 className="text-2xl font-black text-slate-900 hover:text-blue-600 transition-colors mb-1">{m.name}</h4>
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                              <span className="label-caps text-blue-600 bg-blue-50/50 px-2 py-0.5 rounded border border-blue-50">Dosage: {m.dosage}</span>
                              <span className="label-caps text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100">Timing: {m.timing}</span>
                            </div>
                         </div>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-200/50">
                      <p className="text-slate-600 leading-relaxed font-medium">
                        <span className="label-caps block mb-1">Medical Purpose</span> 
                        {m.purpose}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Insights & Advice */}
        <div className="lg:col-span-4 space-y-6">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-100 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-100">Crucial Advice</h3>
              </div>
              <ul className="space-y-6">
                {data.lifestyleAdvice.map((advice, i) => (
                  <li key={i} className="flex gap-3 text-lg font-bold leading-tight">
                    <span className="text-white/40">•</span>
                    <span>{advice}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
             <h3 className="label-caps mb-6">Clinical Translation</h3>
             <div className="p-4 bg-slate-50 rounded-xl text-slate-500 font-mono text-xs leading-relaxed border border-slate-100 mb-6">
                {data.conditionExplanation}
             </div>
             <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide text-center">
               Educational AI Model V2.4
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const CheckCircle = ({ size, className }: { size: number, className?: string }) => <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
