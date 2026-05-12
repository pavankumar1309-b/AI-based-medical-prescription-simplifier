import React from 'react';
import { motion } from 'motion/react';
import { Activity, ShieldCheck, Zap, Heart, ChevronRight, Stethoscope, Clock, CheckCircle2, Pill } from 'lucide-react';

interface LandingProps {
  user?: any;
  entryMode?: 'login';
}

export default function Landing({ entryMode }: LandingProps) {
  // Login functionality removed as requested

  return (
    <div className="overflow-x-hidden pt-12 pb-24">
      {/* Hero Section */}
      <section className="container mx-auto px-4 grid lg:grid-auto-cols lg:grid-flow-col gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl"
        >
          <div className="label-caps mb-6 flex items-center gap-2 border border-blue-100 bg-blue-50 w-fit px-3 py-1 rounded-lg text-blue-700">
            <Zap size={14} /> Digital Health Assistant
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8 uppercase">
            Understand <br/> your <span className="text-blue-600">Health</span> <br/> clearly.
          </h1>
          <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-xl font-medium">
            Upload a scan of your prescription and get a bold, clear guide on meds, dosages, and safety. 
            Simplified by AI, built for clarity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = '/upload'}
              className="bg-blue-600 text-white px-8 py-5 rounded-xl font-black uppercase tracking-wider text-sm shadow-xl shadow-blue-200 flex items-center justify-center gap-3 transition-all hover:bg-blue-700"
            >
              Start Scanning <ChevronRight size={18} />
            </motion.button>
            <button className="bg-white border border-slate-200 text-slate-800 px-8 py-5 rounded-xl font-black uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
              Watch Demo
            </button>
          </div>

          <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
            <div className="flex items-center gap-2 font-semibold"><ShieldCheck size={20}/> HIPAA Ready</div>
            <div className="flex items-center gap-2 font-semibold"><CheckCircle2 size={20}/> 99% Accuracy</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="relative lg:ml-12"
        >
          <div className="relative z-10 bg-white p-6 rounded-[2rem] shadow-2xl border border-blue-50">
            <img 
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop" 
              alt="Medical Prescription" 
              className="rounded-2xl w-full max-w-md"
            />
            
            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -right-8 top-12 bg-white p-4 rounded-2xl shadow-xl border border-green-50 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500 uppercase">Analysis</div>
                <div className="font-bold">Text Extracted</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -left-12 bottom-20 bg-blue-600 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Pill size={24} />
              </div>
              <div>
                <div className="text-xs font-medium text-blue-100 uppercase">Medicine</div>
                <div className="font-bold">Amoxicillin 500mg</div>
              </div>
            </motion.div>
          </div>
          
          {/* Background Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-[100px] -z-10 opacity-60"></div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 mt-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">How it helps you</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Focusing on your health, not deciphering handwriting.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Zap size={32}/>, title: "OCR EXTRACTION", desc: "Our vision system reads even the most complex medical scripts." },
            { icon: <ShieldCheck size={32}/>, title: "SMART SIMPLIFIER", desc: "Complex Latin names translated into bold, everyday language." },
            { icon: <Clock size={32}/>, title: "PRECISION DOSAGE", desc: "Never guess a dose with high-impact, clear timing guides." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl border border-slate-200 hover:border-blue-600 transition-all shadow-sm"
            >
              <div className="w-20 h-20 bg-slate-50 text-blue-600 border border-slate-100 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tighter uppercase">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust section */}
      <section className="mt-32 bg-blue-600 py-20 overflow-hidden relative">
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-white max-w-xl text-center md:text-left">
            <h2 className="text-4xl font-bold mb-6 italic-serif">Start simplifying your health journey today.</h2>
            <p className="text-blue-100 text-lg mb-8">Join thousands of elderly users and families who rely on MediSimpl for clarity.</p>
            <button 
              onClick={() => window.location.href = '/upload'}
              className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl"
            >
              Start Analysis
            </button>
          </div>
          <div className="flex gap-4">
            <div className="w-48 h-64 bg-blue-500/50 rounded-3xl backdrop-blur-sm transform rotate-6 flex flex-col items-center justify-center text-white border border-white/10">
              <Heart size={48} className="mb-4 opacity-50" />
              <div className="font-bold">Heart Health</div>
            </div>
            <div className="w-48 h-64 bg-blue-400/50 rounded-3xl backdrop-blur-sm transform -rotate-3 mt-12 flex flex-col items-center justify-center text-white border border-white/10">
              <Stethoscope size={48} className="mb-4 opacity-50" />
              <div className="font-bold">Family Care</div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>
      </section>
    </div>
  );
}
