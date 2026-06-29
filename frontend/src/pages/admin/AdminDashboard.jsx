import React from 'react';
import { Users, Stethoscope, Calendar, AlertCircle, MessageSquare, TrendingUp, TrendingDown, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Patients', value: '1,245', change: '+12%', isPositive: true, icon: <Users className="h-6 w-6 text-purple-600" />, color: 'bg-purple-100' },
    { title: 'Total Doctors', value: '48', change: '+2', isPositive: true, icon: <Stethoscope className="h-6 w-6 text-pink-600" />, color: 'bg-pink-100' },
    { title: 'Total Appts', value: '8,421', change: '+8%', isPositive: true, icon: <Calendar className="h-6 w-6 text-indigo-600" />, color: 'bg-indigo-100' },
    { title: 'Pending Appts', value: '24', change: '-5', isPositive: true, icon: <AlertCircle className="h-6 w-6 text-orange-600" />, color: 'bg-orange-100' },
    { title: 'Reviews', value: '1,120', change: '+45', isPositive: true, icon: <MessageSquare className="h-6 w-6 text-fuchsia-600" />, color: 'bg-fuchsia-100' },
  ];

  return (
    <div className="space-y-10 animate-fade-in pb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <div className="inline-flex items-center px-4 py-2 bg-purple-100/50 text-[10px] font-black uppercase tracking-[0.3em] text-purple-600 rounded-xl mb-6 shadow-sm border border-purple-100">
             <ShieldCheck className="h-4 w-4 mr-2" /> Authorized Session
           </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-none uppercase tracking-tighter italic">Admin <span className="text-transparent bg-clip-text gradient-brand">Hub</span>.</h1>
          <p className="text-slate-500 font-bold mt-4 uppercase tracking-tight italic border-l-4 border-purple-100 pl-6">Clinical status and patient management dashboard.</p>
        </div>
        <div className="bg-white px-8 py-4 rounded-[2rem] border border-slate-100 shadow-xl shadow-purple-600/5 text-xs font-black text-slate-900 flex items-center self-start uppercase tracking-widest italic group hover:scale-105 transition-transform duration-500">
          <span className="w-3 h-3 rounded-full bg-emerald-500 mr-4 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.5)]"></span>
          Clinical Metrics Active
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-50 hover:shadow-2xl hover:border-purple-100 transition-all duration-700 group transform hover:-translate-y-2 overflow-hidden relative">
            <div className="flex justify-between items-start mb-10">
              <div className={`p-5 rounded-2xl ${stat.color} group-hover:gradient-brand group-hover:text-white group-hover:shadow-[0_20px_40px_rgba(147,51,234,0.3)] transition-all duration-700 shadow-sm`}>
                {stat.icon}
              </div>
              <div className={`flex items-center text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest ${stat.isPositive ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                {stat.change}
              </div>
            </div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.title}</p>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase border-b-4 border-slate-50 pb-4">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Pending Approval Section */}
        <div className="bg-white rounded-[3.5rem] shadow-sm border border-slate-50 p-12 group hover:shadow-2xl transition-all duration-700">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Approval Queue</h2>
            <Link to="/admin/appointments" className="text-purple-600 hover:text-white font-black text-[10px] uppercase tracking-[0.3em] flex items-center bg-purple-50 hover:gradient-brand px-8 py-4 rounded-2xl transition-all border border-purple-100 shadow-xl shadow-purple-600/5">
              Sync Data <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </div>
          
          <div className="space-y-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex flex-col sm:flex-row sm:items-center justify-between p-8 bg-slate-50 border border-slate-50 rounded-[2rem] hover:bg-white hover:shadow-xl transition-all duration-700 relative overflow-hidden group/item">
                <div className="flex items-center mb-6 sm:mb-0 relative z-10">
                  <div className="h-16 w-16 gradient-brand text-white rounded-2xl flex items-center justify-center font-black mr-6 shadow-2xl shadow-purple-600/20 transform group-hover/item:scale-110 group-hover/item:rotate-12 transition-all">
                    JD
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-xl uppercase tracking-tighter italic">John Doe</h4>
                    <p className="text-[10px] text-slate-400 mt-2 font-black uppercase tracking-widest flex items-center italic opacity-70"><Calendar className="h-4 w-4 mr-2 text-purple-600" /> SCHEDULED: OCT 25, 10:00 AM</p>
                  </div>
                </div>
                <div className="flex space-x-3 w-full sm:w-auto relative z-10">
                  <button className="flex-1 sm:flex-none px-10 py-5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-2xl text-[10px] font-black transition-all shadow-2xl hover:scale-110 uppercase tracking-widest">Approve</button>
                  <button className="flex-1 sm:flex-none px-10 py-5 bg-white border border-slate-100 text-slate-500 hover:bg-slate-50 rounded-2xl text-[10px] font-black transition-all uppercase tracking-widest">Queue</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Feedback */}
        <div className="bg-white rounded-[3.5rem] shadow-sm border border-slate-50 p-12 group hover:shadow-2xl transition-all duration-700 h-full flex flex-col">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Patient Feedback</h2>
            <Link to="/admin/feedback" className="text-pink-600 hover:text-white font-black text-[10px] uppercase tracking-[0.3em] flex items-center bg-pink-50 hover:bg-pink-600 px-8 py-4 rounded-2xl transition-all border border-pink-100 shadow-xl shadow-pink-600/5">
              Full Hub <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </div>
          
          <div className="space-y-6 flex-1">
            {[1, 2].map((item) => (
              <div key={item} className="p-10 bg-gradient-to-br from-purple-50/50 to-pink-50/50 rounded-[2.5rem] border border-purple-100/50 hover:bg-white hover:shadow-2xl transition-all duration-700 relative overflow-hidden group/feedback">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex text-pink-500 gap-1.5 transition-transform group-hover/feedback:scale-105">
                    {[1, 2, 3, 4, 5].map((s) => (
                       <svg key={s} className="w-5 h-5 fill-current drop-shadow-sm" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    ))}
                  </div>
                  <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest bg-white px-4 py-2 rounded-xl shadow-sm italic">2h Ago</span>
                </div>
                <h4 className="font-black text-slate-900 text-2xl mb-4 uppercase italic tracking-tighter leading-tight border-b-2 border-white/50 pb-4 opacity-90">Exceptional Clinical Experience!</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-black uppercase tracking-tight opacity-70 italic">
                  "The facility is state-of-the-art and the staff is professional. My mobility has improved significantly thanks to PhysioHub."
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
