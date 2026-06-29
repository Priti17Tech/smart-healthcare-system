import React, { useState } from 'react';
import { Calendar, Clock, User, FileText, CheckCircle2, ChevronRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookAppointment = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    doctor: '',
    date: '',
    time: '',
    treatment: '',
    notes: ''
  });

  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson - Orthopedics' },
    { id: 2, name: 'Dr. Michael Chen - Sports Medicine' },
    { id: 3, name: 'Dr. Emily Davis - Neurology' },
    { id: 4, name: 'Dr. James Wilson - Spine & Posture' },
  ];

  const treatments = [
    'General Consultation',
    'Physical Therapy Session',
    'Post-Surgery Rehab',
    'Sports Injury Assessment',
    'Posture Correction'
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:45 PM'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  
  const submitBooking = (e) => {
    e.preventDefault();
    setStep(4);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in relative pt-10">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight uppercase">Book <span className="text-purple-600">Appointment</span></h1>
        <p className="text-gray-500 text-lg font-bold">Schedule your visit with our elite specialists in seconds.</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12 relative px-2">
        <div className="overflow-hidden h-3 mb-6 flex rounded-full bg-purple-100/50 border border-purple-50">
          <div style={{ width: `${(step / 4) * 100}%` }} className="shadow-lg flex flex-col text-center whitespace-nowrap text-white justify-center gradient-brand transition-all duration-700 ease-in-out"></div>
        </div>
        <div className="flex justify-between text-[10px] sm:text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
          <span className={step >= 1 ? 'text-purple-600' : ''}>Service</span>
          <span className={step >= 2 ? 'text-purple-600' : ''}>Timing</span>
          <span className={step >= 3 ? 'text-purple-600' : ''}>Summary</span>
          <span className={step === 4 ? 'text-purple-600' : ''}>Done</span>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 opacity-30 rounded-full blur-3xl -mr-20 -mt-20"></div>

        {step === 1 && (
          <div className="space-y-10 animate-fade-in flex flex-col h-full relative z-10">
            <h2 className="text-2xl font-black flex items-center text-gray-900 uppercase tracking-tight">
              <div className="bg-purple-100 p-3 text-purple-600 rounded-2xl mr-5 shadow-sm"><User className="h-6 w-6"/></div>
              Step 1: Selection
            </h2>
            
            <div className="space-y-10 flex-1">
              <div>
                <label className="block text-sm font-black text-gray-500 mb-6 uppercase tracking-widest">Which service do you need?</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {treatments.map((t, i) => (
                    <button 
                      key={i} 
                      onClick={() => setFormData({...formData, treatment: t})}
                      className={`p-6 border rounded-[1.5rem] text-left transition-all duration-300 ${formData.treatment === t ? 'border-purple-600 bg-purple-50/50 text-purple-900 ring-4 ring-purple-600/5 shadow-xl scale-[1.03]' : 'border-gray-100 hover:border-purple-200 hover:bg-gray-50 text-gray-600 font-bold'}`}
                    >
                      <span className="font-black text-lg">{t}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-gray-500 mb-6 uppercase tracking-widest pl-1">Preferred Doctor</label>
                <div className="relative">
                  <select 
                    name="doctor" 
                    value={formData.doctor} 
                    onChange={handleChange}
                    className="w-full p-5 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 outline-none text-gray-800 bg-gray-50/50 focus:bg-white transition-all appearance-none cursor-pointer font-black shadow-sm"
                  >
                    <option value="">Any Available Specialist</option>
                    {doctors.map(d => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-purple-600">
                    <ChevronRight className="h-5 w-5 rotate-90" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-10 border-t border-gray-100 mt-10">
              <button 
                onClick={nextStep} 
                disabled={!formData.treatment}
                className={`px-12 py-5 rounded-2xl font-black transition-all flex items-center ${!formData.treatment ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none' : 'gradient-brand text-white shadow-xl shadow-purple-600/20 transform hover:-translate-y-1'}`}
              >
                Next Step
                <ArrowLeft className="ml-3 h-5 w-5 rotate-180" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-10 animate-fade-in flex flex-col h-full relative z-10">
            <h2 className="text-2xl font-black flex items-center text-gray-900 uppercase tracking-tight">
              <div className="bg-purple-100 p-3 text-purple-600 rounded-2xl mr-5 shadow-sm"><Calendar className="h-6 w-6"/></div>
              Step 2: Scheduling
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 flex-1">
              <div>
                <label className="block text-sm font-black text-gray-500 mb-6 uppercase tracking-widest">Select Date</label>
                <div className="bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100 shadow-sm group hover:bg-white transition-colors duration-500">
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange}
                    className="w-full p-5 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 outline-none text-gray-900 bg-white transition-all font-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-gray-500 mb-6 uppercase tracking-widest">Select Time</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
                  {timeSlots.map((time, i) => (
                    <button 
                      key={i} 
                      onClick={() => setFormData({...formData, time})}
                      className={`p-5 border rounded-2xl text-center transition-all duration-300 font-black text-sm ${formData.time === time ? 'gradient-brand text-white shadow-xl scale-[1.05]' : 'border-gray-100 hover:border-purple-300 hover:bg-purple-50 text-gray-600 bg-white shadow-sm'}`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-10 border-t border-gray-100 mt-10">
              <button onClick={prevStep} className="px-10 py-5 rounded-2xl font-black text-gray-500 hover:bg-gray-50 transition-all border border-gray-100 flex items-center group">
                 <ArrowLeft className="mr-3 h-5 w-5 group-hover:-translate-x-1 transition-transform" /> Back
              </button>
              <button 
                onClick={nextStep} 
                disabled={!formData.date || !formData.time}
                className={`px-12 py-5 rounded-2xl font-black transition-all flex items-center ${(!formData.date || !formData.time) ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' : 'gradient-brand text-white shadow-xl shadow-purple-600/20 transform hover:-translate-y-1'}`}
              >
                Review Summary <ChevronRight className="ml-3 h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-fade-in flex flex-col h-full relative z-10">
            <h2 className="text-2xl font-black flex items-center text-gray-900 uppercase tracking-tight">
              <div className="bg-purple-100 p-3 text-purple-600 rounded-2xl mr-5 shadow-sm"><FileText className="h-6 w-6"/></div>
              Step 3: Review
            </h2>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-10 rounded-[3rem] border border-purple-100 mb-2 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
               <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-40 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <h3 className="font-black text-gray-900 text-xl mb-10 border-b border-purple-200/50 pb-6 uppercase tracking-widest italic">Booking Summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-base">
                <div className="bg-white p-6 rounded-[1.5rem] shadow-sm transform hover:scale-[1.02] transition-transform">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest block mb-2">Selected Specialty</span>
                  <span className="font-black text-gray-900 text-lg leading-tight uppercase">{formData.treatment}</span>
                </div>
                <div className="bg-white p-6 rounded-[1.5rem] shadow-sm transform hover:scale-[1.02] transition-transform">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest block mb-2">Your Doctor</span>
                  <span className="font-black text-gray-900 text-lg leading-tight uppercase">{formData.doctor || 'Any Specialist'}</span>
                </div>
                <div className="bg-white p-6 rounded-[1.5rem] shadow-sm transform hover:scale-[1.02] transition-transform border-b-4 border-purple-500">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest block mb-2">Appointment Date</span>
                  <span className="font-black text-purple-600 text-2xl tracking-tighter">{formData.date}</span>
                </div>
                <div className="bg-white p-6 rounded-[1.5rem] shadow-sm transform hover:scale-[1.02] transition-transform border-b-4 border-pink-500">
                  <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest block mb-2">Appointment Time</span>
                  <span className="font-black text-pink-600 text-2xl tracking-tighter">{formData.time}</span>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-black text-gray-500 mb-6 uppercase tracking-widest pl-1">Symptoms (Optional)</label>
              <textarea 
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="4" 
                placeholder="Briefly describe what you're feeling..."
                className="w-full p-6 border border-gray-100 rounded-[2rem] focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 outline-none text-gray-800 bg-gray-50/50 focus:bg-white transition-all resize-none shadow-sm font-bold"
              ></textarea>
            </div>

            <div className="flex justify-between pt-10 border-t border-gray-100 mt-10">
              <button onClick={prevStep} className="px-10 py-5 rounded-2xl font-black text-gray-500 hover:bg-gray-100 transition-all border border-gray-200">
                Back
              </button>
              <button 
                onClick={submitBooking} 
                className="px-12 py-5 rounded-2xl font-black bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-600/20 transform hover:-translate-y-1 transition-all flex items-center"
              >
                Confirm Now <CheckCircle2 className="ml-3 h-6 w-6"/>
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-20 animate-fade-in relative z-10">
             <div className="relative inline-block mb-10">
                <div className="absolute inset-0 bg-green-200 rounded-full blur-2xl opacity-50 animate-pulse"></div>
                <div className="relative mx-auto w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-green-50">
                  <CheckCircle2 className="h-16 w-16 text-white" />
                </div>
             </div>
            
            <h2 className="text-5xl font-black text-gray-900 mb-6 tracking-tighter uppercase italic">Booking Success!</h2>
            <p className="text-gray-500 text-xl max-w-lg mx-auto mb-16 font-bold leading-relaxed">
              Your appointment for <span className="text-purple-600">{formData.treatment}</span> is confirmed for <span className="text-gray-900">{formData.date}</span> at <span className="text-gray-900">{formData.time}</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/dashboard/appointments" className="px-10 py-5 rounded-2xl font-black gradient-brand text-white shadow-xl shadow-purple-600/20 transition-all transform hover:-translate-y-1">
                Manage Appointments
              </Link>
              <Link to="/dashboard" className="px-10 py-5 rounded-2xl font-black text-gray-600 hover:bg-gray-50 border-2 border-gray-100 transition-all">
                Go to Dashboard
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
