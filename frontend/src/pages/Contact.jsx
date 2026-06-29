import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ChevronRight, Activity, Shield } from 'lucide-react';
import { submitContact } from '../services/api';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await submitContact({
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        subject: formData.subject || 'General Inquiry',
        message: formData.message,
      });
      setSuccess('Your message has been sent successfully!');
      setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pt-20">
      
      {/* Header */}
      <section className="bg-gradient-to-b from-purple-50/50 to-white py-24 md:py-32 overflow-hidden border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-100/50 text-purple-700 text-sm font-black mb-10 border border-purple-200 shadow-sm uppercase tracking-widest text-[10px]">
             <Shield className="h-4 w-4 mr-2" />
             The Resilience PhysioHub &amp; Rehab Care
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-gray-900 tracking-tighter mb-10 leading-[0.8] uppercase italic">
            Get in <span className="text-gradient-brand">Touch</span>.
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 font-bold uppercase tracking-tight opacity-70 italic border-l-8 border-purple-600 pl-10">
            Operational Hub: The Resilience PhysioHub &amp; Rehab Care is ready to coordinate your recovery framework.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 -mt-24 z-10 relative pb-40">
        <div className="bg-white rounded-[4rem] shadow-[0_64px_128px_-32px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="gradient-brand text-white p-14 lg:p-24 lg:w-2/5 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-10 rounded-full blur-[100px] -mr-40 -mt-40 transition-opacity duration-1000"></div>
            <div className="relative z-10">
              <h2 className="text-5xl font-black mb-16 tracking-tighter uppercase italic leading-none">Clinical <br/>Contact_Info</h2>
              
              <div className="space-y-12">
                <div className="flex items-start group">
                  <div className="bg-white/10 p-5 rounded-2xl mr-8 backdrop-blur-xl border border-white/20 group-hover:scale-110 group-hover:bg-white group-hover:text-purple-600 transition-all shadow-2xl text-white">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="font-black mb-2 uppercase tracking-widest text-[10px] opacity-60">HQ Address</h4>
                    <p className="text-white font-black text-lg leading-tight uppercase italic tracking-tighter">Swastik Sarita, Sec-10,<br/>Sanpada, Navi Mumbai - 400705</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-white/10 p-5 rounded-2xl mr-8 backdrop-blur-xl border border-white/20 group-hover:scale-110 group-hover:bg-white group-hover:text-purple-600 transition-all shadow-2xl text-white">
                    <Phone className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="font-black mb-2 uppercase tracking-widest text-[10px] opacity-60">Phone Line</h4>
                    <p className="text-white font-black text-2xl leading-none uppercase italic tracking-tighter">+91 90824 18700</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="bg-white/10 p-5 rounded-2xl mr-8 backdrop-blur-xl border border-white/20 group-hover:scale-110 group-hover:bg-white group-hover:text-purple-600 transition-all shadow-2xl text-white">
                    <Mail className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="font-black mb-2 uppercase tracking-widest text-[10px] opacity-60">Clinical Email</h4>
                    <p className="text-white font-black text-lg leading-none italic tracking-tighter lowercase">drmansikkothari03@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-20 pt-10 border-t border-white/10 text-white">
               <div className="flex items-center text-white/40 font-black text-[9px] uppercase tracking-[0.4em]">
                 <Activity className="h-3 w-3 mr-3" /> System_Online
               </div>
            </div>
          </div>
          
          {/* Form Side */}
          <div className="p-14 lg:p-24 lg:w-3/5 bg-white flex flex-col justify-center">
            <h2 className="text-4xl font-black text-gray-900 mb-12 tracking-tighter uppercase italic leading-none">Initialize <br/> <span className="text-gradient-brand">Session</span></h2>
            
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-2xl text-sm font-bold mb-6">
                {success}
              </div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-sm font-bold mb-6">
                {error}
              </div>
            )}

            <form className="space-y-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative">
                  <label className="block text-[10px] font-black text-gray-400 mb-3 pl-1 uppercase tracking-widest">Protocol Identifier [First Name]</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className="w-full px-8 py-5 rounded-2xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-300 outline-none transition-all font-black uppercase text-sm italic tracking-tight" placeholder="JOHN" />
                </div>
                <div className="relative">
                  <label className="block text-[10px] font-black text-gray-400 mb-3 pl-1 uppercase tracking-widest">Protocol Identifier [Last Name]</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className="w-full px-8 py-5 rounded-2xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-300 outline-none transition-all font-black uppercase text-sm italic tracking-tight" placeholder="DOE" />
                </div>
              </div>

              <div className="relative">
                <label className="block text-[10px] font-black text-gray-400 mb-3 pl-1 uppercase tracking-widest">Comm Channel [Email]</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-8 py-5 rounded-2xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-300 outline-none transition-all font-black uppercase text-sm italic tracking-tight" placeholder="YOU@EXAMPLE.COM" />
              </div>

              <div className="relative">
                <label className="block text-[10px] font-black text-gray-400 mb-3 pl-1 uppercase tracking-widest">Subject Line</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-8 py-5 rounded-2xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-300 outline-none transition-all font-black uppercase text-sm italic tracking-tight" placeholder="APPOINTMENT REQUEST" />
              </div>
              
              <div className="relative">
                <label className="block text-[10px] font-black text-gray-400 mb-3 pl-1 uppercase tracking-widest">Operational Message</label>
                <textarea rows="6" name="message" value={formData.message} onChange={handleChange} required className="w-full px-8 py-5 rounded-3xl border border-gray-50 bg-gray-50/50 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-300 outline-none transition-all font-black uppercase text-sm italic tracking-tight resize-none" placeholder="DESCRIBE YOUR RECOVERY NEEDS..."></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={loading}
                className="w-full gradient-brand hover:opacity-95 text-white font-black py-7 rounded-[2rem] transition-all shadow-2xl shadow-purple-600/30 transform hover:scale-105 flex items-center justify-center text-xs uppercase tracking-[0.3em] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Deploying...' : 'Deploy Data Packet'}
                {!loading && <Send className="ml-4 h-5 w-5 rotate-[-45deg]" />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="mx-4 sm:mx-12 lg:mx-20 mb-32 relative group border border-gray-100 rounded-[4rem] overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-purple-600 bg-opacity-10 z-10 pointer-events-none mix-blend-color group-hover:opacity-0 transition-opacity duration-1000"></div>
          <iframe 
            title="Clinic Location"
            className="w-full h-[600px] border-0 filter grayscale group-hover:grayscale-0 transition-all duration-[2000ms] scale-105 group-hover:scale-100"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4983050085!2d72.9995167!3d19.041852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3938be9b2bf%3A0xc3484f90d1487cf!2sSanpada%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1711394432000!5m2!1sen!2sin" 
            allowFullScreen="" 
            loading="lazy" 
          ></iframe>
      </section>

    </div>
  );
};

export default Contact;
