import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import logoImage from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Logo and Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative h-12 w-12 flex-shrink-0">
                <img src={logoImage} alt="PhysioHub Logo" className="absolute inset-0 h-full w-full object-contain transform group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-2xl font-black text-gray-900 tracking-tighter uppercase italic">
                Physio<span className="text-gradient-brand">Hub</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm font-black leading-relaxed mb-10 mt-8 uppercase tracking-tight opacity-70 italic border-l-4 border-purple-50 pl-6">
              Expert clinical care through advanced therapeutic modalities and personalized recovery frameworks.
            </p>
            <div className="flex space-x-5 mt-8">
              <a 
                href="https://www.youtube.com/@ResiliencePhysioHubRehabcare" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 hover:gradient-brand hover:text-white hover:border-transparent hover:shadow-xl transition-all"
                title="Youtube"
              >
                <Youtube size={18} />
              </a>
              <a 
                href="https://www.instagram.com/dr.mansi_kothari03?igsh=MTNmMTc0ZXZkc2JoNA==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 hover:gradient-brand hover:text-white hover:border-transparent hover:shadow-xl transition-all"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="#" 
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 hover:gradient-brand hover:text-white hover:border-transparent hover:shadow-xl transition-all"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-purple-600 font-black mb-10 uppercase tracking-[0.3em] text-[10px] italic border-b-2 border-purple-50 pb-2 w-max">Navigation</h3>
            <ul className="space-y-6">
              {[
                { name: 'Home', path: '/' },
                { name: 'Find Doctors', path: '/doctors' },
                { name: 'Our Services', path: '/services' },
                { name: 'Contact Hub', path: '/contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} className="text-gray-900 font-black hover:text-purple-600 transition-colors uppercase tracking-widest text-[10px] italic flex items-center group">
                    <span className="h-1 w-0 bg-purple-600 mr-0 group-hover:w-3 group-hover:mr-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h3 className="text-purple-600 font-black mb-10 uppercase tracking-[0.3em] text-[10px] italic border-b-2 border-purple-50 pb-2 w-max">Specialties</h3>
            <ul className="space-y-6">
              {[
                'Manual Therapy',
                'Stroke Rehab',
                'TKR Rehabilitation',
                'Advanced Modalities'
              ].map((specialty, idx) => (
                <li key={idx}>
                  <Link to="/services" className="text-gray-900 font-black hover:text-purple-600 transition-colors uppercase tracking-widest text-[10px] italic flex items-center group">
                    <span className="h-1 w-0 bg-pink-500 mr-0 group-hover:w-3 group-hover:mr-3 transition-all duration-300"></span>
                    {specialty}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-purple-600 font-black mb-10 uppercase tracking-[0.3em] text-[10px] italic border-b-2 border-purple-50 pb-2 w-max">Connect</h3>
            <ul className="space-y-10">
              <li className="flex items-start group">
                <div className="h-10 w-10 flex flex-shrink-0 items-center justify-center rounded-xl bg-gray-50 text-purple-600 group-hover:gradient-brand group-hover:text-white transition-all shadow-sm">
                  <Phone size={18} />
                </div>
                <div className="ml-6">
                   <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1 group-hover:text-purple-600 transition-colors">Emergency Line</p>
                   <span className="text-gray-900 font-black text-sm italic tracking-tighter uppercase whitespace-nowrap">+91 90824 18700</span>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="h-10 w-10 flex flex-shrink-0 items-center justify-center rounded-xl bg-gray-50 text-purple-600 group-hover:gradient-brand group-hover:text-white transition-all shadow-sm">
                  <Mail size={18} />
                </div>
                <div className="ml-6">
                   <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1 group-hover:text-purple-600 transition-colors">Direct Email</p>
                   <span className="text-gray-900 font-black text-xs italic tracking-tighter lowercase block break-all">drmansikkothari03@gmail.com</span>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="h-10 w-10 flex flex-shrink-0 items-center justify-center rounded-xl bg-gray-50 text-purple-600 group-hover:gradient-brand group-hover:text-white transition-all shadow-sm">
                  <MapPin size={18} />
                </div>
                <div className="ml-6">
                   <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1 group-hover:text-purple-600 transition-colors">Location</p>
                   <span className="text-gray-900 font-black text-xs italic tracking-tighter uppercase leading-tight block">Swastik Sarita, Sec-10, Sanpada,<br/>Navi Mumbai - 400705</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-center md:text-left">
            <p className="text-gray-300 text-[9px] font-black uppercase tracking-[0.4em] italic">
              &copy; {new Date().getFullYear()} PhysioHub clinical Group. All rights reserved.
            </p>
          <div className="flex space-x-10 text-[9px] font-black uppercase tracking-[0.4em] italic">
            <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">Security</a>
            <a href="#" className="text-gray-400 hover:text-purple-600 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
