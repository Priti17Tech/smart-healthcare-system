import React from 'react';
import { Calendar, Clock, Activity, FileText, ChevronRight, Video } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="space-y-10 animate-fade-in relative z-10">
      
      {/* Welcome Section */}
      <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-50 opacity-40 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="text-center md:text-left relative z-10">
          <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight uppercase italic tracking-tighter">Welcome back, <span className="text-purple-600">John</span>! 👋</h1>
          <p className="text-gray-500 text-lg font-bold uppercase tracking-tight opacity-70">Your private healthcare summary for today.</p>
        </div>
        <Link to="/dashboard/book-appointment" className="mt-8 md:mt-0 gradient-brand hover:opacity-90 text-white px-10 py-5 rounded-[2rem] font-black transition-all shadow-xl shadow-purple-600/20 transform hover:-translate-y-1 flex items-center relative z-10 uppercase tracking-widest text-xs">
          <Calendar className="mr-3 h-5 w-5" />
          Book Appointment
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column (Upcoming Appts + Quick Actions) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Upcoming Appointment */}
          <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic">Next Appointment</h2>
              <Link to="/dashboard/appointments" className="text-purple-600 font-black text-sm hover:underline flex items-center uppercase tracking-widest text-[10px]">
                View History <ChevronRight className="h-4 w-4 ml-1"/>
              </Link>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50/50 to-pink-50/30 border border-purple-100 rounded-[2.5rem] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between relative overflow-hidden group hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-40 rounded-full blur-3xl -mr-16 -mt-16"></div>
              
              <div className="flex items-center mb-8 sm:mb-0 relative z-10 w-full sm:w-auto">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-50 group-hover:scale-110 transition-transform mr-6">
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-black text-2xl text-gray-900 leading-tight uppercase italic tracking-tighter">Dr. Sarah Johnson</h3>
                  <p className="text-purple-600 font-black text-[10px] uppercase tracking-[0.2em] mt-2">Orthopedic Physiotherapy</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:items-end relative z-10 space-y-4 w-full sm:w-auto">
                <div className="flex items-center text-gray-900 font-black bg-white px-8 py-4 rounded-2xl shadow-sm w-full sm:w-auto justify-center sm:justify-start transform hover:scale-105 transition-transform border border-purple-50 uppercase tracking-tight text-sm">
                   <Clock className="h-5 w-5 mr-3 text-purple-600" />
                   Today, 2:30 PM
                </div>
                <div className="flex items-center text-[10px] font-black text-pink-700 bg-pink-100/50 px-6 py-3 rounded-2xl w-full sm:w-auto justify-center sm:justify-start uppercase tracking-widest">
                   <Video className="h-4 w-4 mr-2" />
                   Online Consultation
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tighter uppercase italic">Quick Controls</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <Link to="/dashboard/treatments" className="flex items-center p-8 border border-gray-50 rounded-[2rem] hover:border-purple-200 hover:bg-purple-50 hover:shadow-xl transition-all group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 opacity-0 group-hover:opacity-100 rounded-full blur-2xl transition-opacity"></div>
                <div className="bg-purple-50 p-6 rounded-2xl mr-8 group-hover:gradient-brand group-hover:scale-110 group-hover:text-white transition-all shadow-sm border border-purple-100">
                  <Activity className="h-8 w-8 transition-colors" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-black text-gray-900 text-xl tracking-tighter leading-tight uppercase italic">Daily Routines</h4>
                  <p className="text-[10px] text-gray-400 mt-1 font-black uppercase tracking-widest">12 Tasks Active</p>
                </div>
              </Link>
              <Link to="/dashboard/profile" className="flex items-center p-8 border border-gray-50 rounded-[2rem] hover:border-pink-200 hover:bg-pink-50 hover:shadow-xl transition-all group overflow-hidden relative">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-pink-100 opacity-0 group-hover:opacity-100 rounded-full blur-2xl transition-opacity"></div>
                <div className="bg-pink-50 p-6 rounded-2xl mr-8 group-hover:bg-pink-600 group-hover:scale-110 group-hover:text-white transition-all shadow-sm border border-pink-100">
                  <FileText className="h-8 w-8 transition-colors" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-black text-gray-900 text-xl tracking-tighter leading-tight uppercase italic">Health Records</h4>
                  <p className="text-[10px] text-gray-400 mt-1 font-black uppercase tracking-widest">Sync Documents</p>
                </div>
              </Link>
            </div>
          </div>
          
        </div>

        {/* Right Column (Health Tips) */}
        <div className="space-y-10">
          <div className="bg-gradient-to-br from-purple-700 via-purple-800 to-pink-700 rounded-[3.5rem] p-10 shadow-2xl text-white relative overflow-hidden h-full transform transition-transform hover:rotate-1 duration-700">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -ml-20 -mb-20"></div>
            
            <div className="relative z-10 h-full flex flex-col">
              <h2 className="text-3xl font-black mb-12 flex items-center tracking-tighter uppercase italic">
                Daily Tips <span className="ml-3">✨</span>
              </h2>
              
              <div className="space-y-8 flex-1">
                <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10 relative z-10 hover:bg-white/20 transition-all duration-500 group">
                  <h3 className="font-black text-pink-200 uppercase tracking-[0.3em] text-[10px] mb-6 border-b border-white/10 pb-2">Posture Check</h3>
                  <p className="text-white leading-relaxed mb-10 font-black text-lg uppercase tracking-tight italic opacity-90">
                    Adjust your display to eye level and maintain spinal alignment for optimal recovery.
                  </p>
                  <Link to="/dashboard/treatments" className="inline-flex items-center text-[10px] font-black text-white hover:opacity-80 transition-opacity bg-white/20 px-8 py-4 rounded-2xl uppercase tracking-widest">
                    View Programs <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
                
                <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10 relative z-10 hover:bg-white/20 transition-all duration-500 group">
                  <h3 className="font-black text-pink-200 uppercase tracking-[0.3em] text-[10px] mb-6 border-b border-white/10 pb-2">Hydration Sync</h3>
                  <p className="text-white leading-relaxed font-black text-lg uppercase tracking-tight italic opacity-90">
                    Maintain fluid levels to optimize joint lubrication and musculoskeletal performance.
                  </p>
                </div>
              </div>

              <div className="mt-16 pt-10 border-t border-white/10 text-center">
                 <p className="text-white/40 font-black text-[10px] uppercase tracking-[0.4em] italic">PhysioHub Elite Assistant</p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Dashboard;
