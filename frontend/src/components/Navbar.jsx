import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, ChevronDown, Activity, Heart, Stethoscope, Users, Zap, Brain, Bone, Hand, Waves, Flame, Syringe, HeartPulse } from 'lucide-react';
import logoImage from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  const services = [
    { name: 'IFT / TENS / US', icon: <Waves className="h-5 w-5 text-purple-600" /> },
    { name: 'EMS Therapy', icon: <Zap className="h-5 w-5 text-pink-600" /> },
    { name: 'Manual Therapy', icon: <Hand className="h-5 w-5 text-indigo-600" /> },
    { name: 'Cupping Therapy', icon: <Activity className="h-5 w-5 text-rose-600" /> },
    { name: 'Stroke Recovery', icon: <Brain className="h-5 w-5 text-purple-600" /> },
    { name: 'Post TKR Rehab', icon: <Bone className="h-5 w-5 text-indigo-600" /> },
    { name: 'Dry Needling', icon: <Syringe className="h-5 w-5 text-teal-600" /> },
    { name: 'Cardiac Rehab', icon: <HeartPulse className="h-5 w-5 text-red-500" /> },
    { name: 'Speech Therapy', icon: <Brain className="h-5 w-5 text-rose-500" /> },
    { name: 'Fire Cupping', icon: <Flame className="h-5 w-5 text-orange-600" /> },
    { name: 'Exercise Therapy', icon: <Activity className="h-5 w-5 text-green-600" /> },
    { name: 'Pelvic Exercises', icon: <Activity className="h-5 w-5 text-pink-500" /> },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed w-full z-50 bg-white border-b border-gray-100 shadow-sm h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center relative h-full">

          <Link to="/" className="flex items-center space-x-3 group relative h-16">
            <div className="relative w-16 h-16">
              <img
                src={logoImage}
                alt="PhysioHub Logo"
                className="absolute top-1/2 left-0 -translate-y-1/2 h-24 w-auto object-contain transform group-hover:scale-110 transition-transform drop-shadow-sm max-w-none"
              />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gray-900 uppercase italic ml-2">
              Physio<span className="text-gradient-brand font-black">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            <div className="flex items-center space-x-8 h-full">
              <Link to="/" className={`text-sm font-black transition-colors uppercase tracking-widest ${location.pathname === '/' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'}`}>Home</Link>

              <div className="relative" ref={dropdownRef}>
                <button
                  onMouseEnter={() => setIsServicesOpen(true)}
                  className="flex items-center text-sm font-black text-gray-600 hover:text-purple-600 transition-colors py-8 outline-none uppercase tracking-widest"
                >
                  Our Services
                  <ChevronDown className={`ml-2 h-4 w-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {isServicesOpen && (
                  <div
                    onMouseLeave={() => setIsServicesOpen(false)}
                    className="absolute left-1/2 -translate-x-1/2 mt-0 w-[800px] bg-white rounded-[3.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] border border-gray-50 p-12 grid grid-cols-2 gap-x-10 animate-fade-in"
                  >
                    {services.map((service, index) => (
                      <Link
                        key={index}
                        to="/services"
                        className="flex items-center p-6 rounded-[2rem] hover:bg-purple-50 transition-all group border border-transparent hover:border-purple-100"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 group-hover:gradient-brand group-hover:scale-110 group-hover:rotate-12 group-hover:text-white transition-all mr-6">
                          {service.icon}
                        </div>
                        <span className="text-sm font-black text-gray-900 group-hover:text-purple-600 uppercase tracking-tighter italic leading-tight">{service.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/doctors" className={`text-sm font-black transition-colors uppercase tracking-widest ${location.pathname === '/doctors' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'}`}>Doctors</Link>
              <Link to="/contact" className={`text-sm font-black transition-colors uppercase tracking-widest ${location.pathname === '/contact' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'}`}>Contact</Link>
            </div>

            <div className="flex items-center space-x-4 border-l border-gray-100 pl-8">
              <Link
                to="/signup"
                className="gradient-brand text-white px-10 py-4 rounded-2xl text-xs font-black hover:opacity-90 transition-all shadow-xl shadow-purple-600/20 transform hover:-translate-y-1 flex items-center uppercase tracking-widest"
              >
                Booking Hub
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 bg-purple-50 rounded-2xl text-purple-600 hover:bg-purple-100 transition-colors shadow-sm"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden absolute w-full bg-white shadow-2xl transition-all duration-500 ease-in-out overflow-hidden top-20 border-t border-gray-50 ${isOpen ? 'max-h-[90vh] opacity-100 py-10' : 'max-h-0 opacity-0 py-0'
          }`}
      >
        <div className="px-8 space-y-10 overflow-y-auto max-h-full pb-10">
          <Link to="/" className="block text-2xl font-black text-gray-900 uppercase tracking-tighter italic" onClick={() => setIsOpen(false)}>Home</Link>
          <div className="space-y-6">
            <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Specialized Services</p>
            <div className="grid grid-cols-1 gap-4">
              {services.slice(0, 6).map((service, index) => (
                <Link key={index} to="/services" className="flex items-center p-4 bg-gray-50 rounded-2xl text-gray-900 font-black text-sm uppercase italic tracking-tight" onClick={() => setIsOpen(false)}>
                  <span className="mr-4">{service.icon}</span>
                  {service.name}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/doctors" className="block text-2xl font-black text-gray-900 uppercase tracking-tighter italic" onClick={() => setIsOpen(false)}>Doctors</Link>
          <Link to="/contact" className="block text-2xl font-black text-gray-900 uppercase tracking-tighter italic" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link to="/signup" className="gradient-brand text-white py-6 rounded-2xl text-center font-black shadow-2xl uppercase tracking-widest" onClick={() => setIsOpen(false)}>Book Now</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
