import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Camera, Upload, X, ChevronRight, Activity, ShieldAlert, Zap, Image as ImageIcon } from 'lucide-react';
import { analyzePrescription } from '../services/geminiService';
import { useNavigate } from 'react-router-dom';

export default function UploadPrescription() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzePrescription(image);
      
      // Store in session storage for the results page
      sessionStorage.setItem('last_result', JSON.stringify(result));
      
      // Also update local history for dashboard
      const history = JSON.parse(localStorage.getItem('medscript_history') || '[]');
      const newEntry = {
        id: Date.now().toString(),
        analysis: result,
        createdAt: { seconds: Math.floor(Date.now() / 1000) }
      };
      localStorage.setItem('medscript_history', JSON.stringify([newEntry, ...history].slice(0, 10)));
      
      navigate('/results');
    } catch (err: any) {
      console.error(err);
      setError("AI was unable to read the prescription clearly. Please try a sharper photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="text-center mb-16">
        <div className="label-caps mb-2">Diagnostic Scan</div>
        <h1 className="text-6xl font-black text-slate-900 tracking-tighter uppercase leading-none">
          Simplify <br/> <span className="text-blue-600">Health</span>
        </h1>
        <p className="text-slate-500 mt-6 font-medium">Upload or capture your prescription for AI analysis.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
        {!image ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="group cursor-pointer border-2 border-dashed border-slate-200 rounded-2xl p-16 flex flex-col items-center justify-center gap-6 hover:border-blue-400 hover:bg-blue-50/50 transition-all"
          >
            <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-xl shadow-blue-200">
              <Camera size={40} />
            </div>
            <div className="text-center">
              <p className="text-lg font-black uppercase tracking-tight text-slate-800">Select Image File</p>
              <p className="label-caps mt-2 underline">Capture or Browse</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200 shadow-inner">
              <img src={image} alt="Preview" className="w-full h-full object-contain" />
              <button 
                onClick={() => setImage(null)}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur text-slate-600 rounded-lg hover:bg-white transition-colors shadow-lg border border-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3 text-sm font-bold uppercase tracking-tight">
                 <ShieldAlert size={20} />
                 <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleStartAnalysis}
              disabled={isAnalyzing}
              className={`w-full py-6 rounded-xl font-black uppercase tracking-widest text-lg flex items-center justify-center gap-4 transition-all shadow-xl ${
                isAnalyzing 
                ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none" 
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200"
              }`}
            >
              {isAnalyzing ? (
                <>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                    <Activity size={24} />
                  </motion.div>
                  Analyzing Scan...
                </>
              ) : (
                <>
                  Process Script <ChevronRight size={24} />
                </>
              )}
            </button>
          </div>
        )}

        <div className="mt-10 grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-center gap-4">
             <div className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-blue-600 shadow-sm">
               <Zap size={20} />
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">OCR Extraction Engine</span>
          </div>
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-center gap-4">
             <div className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-blue-600 shadow-sm">
               <ShieldAlert size={20} />
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Encrypted Processing</span>
          </div>
        </div>
      </div>

      <div className="mt-12 p-6 bg-blue-50 rounded-3xl border border-blue-100 flex gap-4">
        <Activity size={24} className="text-blue-600 shrink-0" />
        <p className="text-sm text-blue-800 leading-relaxed italic">
          Tip: For best results, place the prescription on a flat surface with good lighting and hold your phone directly above it.
        </p>
      </div>
    </div>
  );
}
