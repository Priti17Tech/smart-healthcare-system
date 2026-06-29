import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CalendarPlus, Calendar, User, Activity, MessageSquare, Menu, X, LogOut } from 'lucide-react';

const PatientLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: 'Book Appointment', path: '/dashboard/book-appointment', icon: <CalendarPlus className="h-5 w-5" /> },
    { name: 'My Appointments', path: '/dashboard/appointments', icon: <Calendar className="h-5 w-5" /> },
    { name: 'Treatments & Exercises', path: '/dashboard/treatments', icon: <Activity className="h-5 w-5" /> },
    { name: 'My Profile', path: '/dashboard/profile', icon: <User className="h-5 w-5" /> },
    { name: 'Feedback', path: '/dashboard/feedback', icon: <MessageSquare className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-transparent flex overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 bg-gray-50 -z-10"></div>
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-3xl -mr-64 -mt-64 -z-10 animate-pulse"></div>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 flex items-center justify-between px-6 py-4 shadow-sm">
        <div className="font-black text-2xl tracking-tighter text-gray-900">
           Physio<span className="text-purple-600">Hub</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-500 hover:bg-purple-50 rounded-xl transition-colors">
          {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 bg-white border-r border-gray-100 w-72 z-40 transform transition-all duration-500 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none'}`}>
        <div className="p-8 hidden lg:block">
          <Link to="/" className="flex items-center space-x-2">
            <h2 className="text-2xl font-black text-gray-900 tracking-tighter">Physio<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Hub</span></h2>
          </Link>
          <div className="inline-block mt-2 px-3 py-1 bg-purple-50 text-[10px] font-black uppercase tracking-[0.2em] text-purple-600 rounded-full">Patient Portal</div>
        </div>
        
        <nav className="px-4 space-y-2 mt-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center px-6 py-4 rounded-2xl transition-all duration-300 group ${isActive ? 'gradient-brand text-white shadow-lg shadow-purple-600/20' : 'text-gray-500 hover:bg-purple-50 hover:text-purple-600 font-bold'}`}
              >
                <div className={`mr-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-purple-600'}`}>
                   {item.icon}
                </div>
                <span className="text-sm font-black">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-4">
          <Link to="/" className="flex items-center px-6 py-4 text-rose-500 hover:bg-rose-50 rounded-2xl transition-all font-black text-sm group">
            <LogOut className="h-5 w-5 mr-4 group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Content */}
      <main className={`flex-1 min-h-screen transition-all duration-500 ${isSidebarOpen ? 'lg:ml-72 opacity-50 blur-sm lg:opacity-100 lg:blur-none' : 'lg:ml-72'}`}>
        <div className="p-6 md:p-12 max-w-7xl mx-auto pt-24 lg:pt-12">
          <Outlet />
        </div>
      </main>

      {/* Overlay */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-gray-950/20 backdrop-blur-sm z-30 transition-all duration-500" onClick={() => setIsSidebarOpen(false)}></div>
      )}
    </div>
  );
};

export default PatientLayout;
