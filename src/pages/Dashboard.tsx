import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Activity, Clock, FileText, Plus, ChevronRight, Search, Pill, LogOut, LayoutGrid, List } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const fetchPrescriptions = () => {
      try {
        const history = JSON.parse(localStorage.getItem('medscript_history') || '[]');
        setPrescriptions(history);
      } catch (err) {
        console.error("Error reading history:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="label-caps mb-2">Patient Overview</div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">
            Welcome, <span className="text-blue-600">User</span>
          </h1>
          <p className="text-slate-500 mt-4 font-medium">You have {prescriptions.length} simplified records in your local cache.</p>
        </div>
        <div className="flex gap-4">
          <Link 
            to="/upload" 
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-black uppercase tracking-wider text-sm shadow-xl shadow-blue-200 flex items-center gap-3 hover:bg-blue-700 transition-all"
          >
            <Plus size={20} /> New Scan
          </Link>
        </div>
      </header>

      {/* Stats / Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm col-span-3">
           <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Clock size={20} className="text-blue-600" /> Recent History
              </h2>
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
                 <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                   <LayoutGrid size={18} />
                 </button>
                 <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                 >
                   <List size={18} />
                 </button>
              </div>
           </div>

           {loading ? (
             <div className="py-20 flex justify-center">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                 <Activity size={32} className="text-blue-200" />
               </motion.div>
             </div>
           ) : prescriptions.length > 0 ? (
             <div className={viewMode === 'grid' ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
               {prescriptions.map((p, i) => (
                 <motion.div
                   key={p.id}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                 >
                   <Link 
                     to={`/results`}
                     onClick={() => sessionStorage.setItem('last_result', JSON.stringify(p.analysis))}
                     className={`group block bg-white rounded-2xl border transition-all ${
                       viewMode === 'grid' 
                       ? "p-6 border-slate-200 hover:border-blue-600 hover:shadow-lg" 
                       : "p-4 flex items-center justify-between border-slate-200 hover:bg-slate-50"
                     }`}
                   >
                     <div className={viewMode === 'list' ? 'flex items-center gap-6 flex-1' : ''}>
                        <div className="w-14 h-14 bg-slate-50 border border-slate-100 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all mb-4 md:mb-0 shadow-sm shrink-0">
                          <FileText size={28} />
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                            {p.analysis?.patientName || 'Medical Record'}
                          </h3>
                          <div className="label-caps mt-1 flex items-center gap-1.5 opacity-70">
                            <Clock size={12}/> {p.createdAt?.seconds ? format(new Date(p.createdAt.seconds * 1000), 'MMM dd, yyyy') : 'Recently'}
                          </div>
                          {viewMode === 'grid' && (
                            <div className="mt-6 flex flex-wrap gap-2">
                              {p.analysis?.medicines?.slice(0, 2).map((m: any, idx: number) => (
                                <span key={idx} className="text-[9px] bg-slate-100 text-slate-400 px-2 py-0.5 rounded border border-slate-200 font-black uppercase tracking-widest">
                                  {m.name}
                                </span>
                              ))}
                              {p.analysis?.medicines?.length > 2 && (
                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">+{p.analysis.medicines.length - 2}</span>
                              )}
                            </div>
                          )}
                        </div>
                     </div>
                     <ChevronRight className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={24} />
                   </Link>
                 </motion.div>
               ))}
             </div>
           ) : (
             <div className="py-20 text-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Activity size={32} className="text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-700">No history yet</h3>
                <p className="text-slate-400 mb-6">Your simplified prescriptions will appear here.</p>
                <Link to="/upload" className="text-blue-600 font-bold hover:underline">Start your first analysis</Link>
             </div>
           )}
        </div>

        {/* Sidebar Cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-3xl text-white shadow-xl shadow-blue-200 relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-md">
                <Activity size={20} />
              </div>
              <h3 className="font-bold text-xl mb-2">Upgrade to Pro</h3>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">Get unlimited AI analysis and family cloud sync.</p>
              <button className="w-full bg-white text-blue-600 py-3 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm">Explore Plans</button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Pill size={18} className="text-blue-600" /> Health Tips
            </h3>
            <ul className="space-y-4">
              {[
                "Always take antibiotics as prescribed for the full course.",
                "Drink plenty of water when taking supplements.",
                "Keep a list of your allergies in your profile."
              ].map((tip, i) => (
                <li key={i} className="text-sm text-slate-500 leading-relaxed pl-4 border-l-2 border-blue-100">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
