import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Calendar, 
  Briefcase, 
  MessageSquare, 
  Menu, 
  X, 
  LogOut,
  ShieldAlert
} from 'lucide-react';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: 'Manage Patients', path: '/admin/patients', icon: <Users className="h-5 w-5" /> },
    { name: 'Physiotherapists', path: '/admin/physiotherapists', icon: <Stethoscope className="h-5 w-5" /> },
    { name: 'Appointments', path: '/admin/appointments', icon: <Calendar className="h-5 w-5" /> },
    { name: 'Services', path: '/admin/services', icon: <Briefcase className="h-5 w-5" /> },
    { name: 'Feedback Hub', path: '/admin/feedback', icon: <MessageSquare className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-transparent flex overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 bg-slate-50 -z-10"></div>
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-slate-200/50 rounded-full blur-3xl -mr-64 -mt-64 -z-10 animate-pulse"></div>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 w-full bg-slate-900 border-b border-slate-800 z-50 flex items-center justify-between px-6 py-4 shadow-xl">
        <div className="font-black text-2xl tracking-tighter text-white">
          Admin<span className="text-purple-400">Hub</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:bg-slate-800 rounded-xl transition-colors">
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 bg-slate-950 border-r border-slate-900 w-72 z-40 transform transition-all duration-500 ease-in-out lg:translate-x-0 flex flex-col shadow-2xl ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:shadow-none'}`}>
        <div className="p-8 hidden lg:block border-b border-slate-900 bg-black/20">
          <Link to="/" className="flex items-center space-x-2">
            <h2 className="text-2xl font-black text-white tracking-tighter italic">Physio<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-black">Hub</span></h2>
          </Link>
          <div className="mt-2 inline-flex items-center text-[10px] font-black tracking-widest text-slate-400 uppercase">
             <ShieldAlert className="h-3 w-3 mr-2 text-purple-500" /> Administrative Area
          </div>
        </div>
        
        <nav className="p-4 space-y-2 mt-4 flex-grow overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (location.pathname === '/admin' && item.path === '/admin');
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center px-6 py-4 rounded-2xl transition-all duration-300 group ${isActive ? 'gradient-brand text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:bg-slate-900 hover:text-white font-bold'}`}
              >
                <div className={`mr-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-purple-400'}`}>
                   {item.icon}
                </div>
                <span className="text-sm font-black">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-8 border-t border-slate-900 bg-black/20">
          <Link to="/" className="flex items-center px-6 py-4 text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all font-black text-sm group">
            <LogOut className="h-5 w-5 mr-4 group-hover:-translate-x-1 transition-transform" />
            Exit Mode
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 min-h-screen transition-all duration-500 ${isSidebarOpen ? 'lg:ml-72 opacity-50 blur-sm lg:opacity-100 lg:blur-none' : 'lg:ml-72'}`}>
        <div className="p-6 md:p-12 lg:p-16 max-w-7xl mx-auto pt-24 lg:pt-0">
          <header className="mb-12 hidden lg:block">
             <h1 className="text-gray-900 text-3xl font-black tracking-tight uppercase">System Overview</h1>
             <p className="text-slate-500 font-bold mt-1 uppercase text-xs tracking-widest">Real-time control panel</p>
          </header>
          <Outlet />
        </div>
      </main>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-30 transition-shadow duration-500" onClick={() => setIsSidebarOpen(false)}></div>
      )}
    </div>
  );
};

export default AdminLayout;
