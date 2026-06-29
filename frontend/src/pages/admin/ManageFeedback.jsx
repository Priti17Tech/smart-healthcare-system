import React, { useState } from 'react';
import { Star, Search, Trash2, AlertTriangle } from 'lucide-react';

const ManageFeedback = () => {
  const [filter, setFilter] = useState('All');
  
  const reviews = [
    { id: 'REV-1', patient: 'John Doe', rating: 5, date: 'Oct 24, 2026', text: 'Dr. Sarah was amazing. The facility is clean and the staff is very welcoming. Highly recommend this clinic.', status: 'Published' },
    { id: 'REV-2', patient: 'Emma Wilson', rating: 4, date: 'Oct 22, 2026', text: 'Good experience overall. The wait time was a bit long, but the therapy session was very helpful.', status: 'Published' },
    { id: 'REV-3', patient: 'Anonymous Patient', rating: 1, date: 'Oct 20, 2026', text: 'Extremely unprofessional behavior at the front desk. The doctor was late by 45 minutes.', status: 'Flagged' },
    { id: 'REV-4', patient: 'Michael Brown', rating: 5, date: 'Oct 18, 2026', text: 'Best physiotherapy center in the city. My back pain is completely gone after 4 sessions.', status: 'Published' },
    { id: 'REV-5', patient: 'Sarah Davis', rating: 3, date: 'Oct 15, 2026', text: 'Treatment is okay but the scheduling system is very confusing online.', status: 'Published' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Feedback Hub</h1>
          <p className="text-slate-500 font-medium mt-1">Monitor patient reviews, respond, or moderate content.</p>
        </div>
        <div className="flex space-x-2">
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2.5 border border-emerald-100 rounded-xl flex items-center shadow-sm">
            <span className="font-extrabold mr-2">4.6</span> <Star className="h-5 w-5 fill-emerald-500 text-emerald-500 mr-2"/> Average Rating
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="flex space-x-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
             {['All', 'Published', 'Flagged'].map(status => (
                <button 
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                    filter === status 
                      ? 'bg-white text-indigo-700 shadow-sm border border-slate-200' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  {status}
                </button>
              ))}
          </div>
          <div className="relative w-full sm:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search reviews..."
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-sm text-sm font-medium"
            />
          </div>
        </div>

        {/* Reviews List */}
        <div className="divide-y divide-slate-100">
          {reviews.filter(r => filter === 'All' || r.status === filter).map(review => (
            <div key={review.id} className="p-6 hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row justify-between gap-6 group">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="font-extrabold text-slate-900 text-lg">{review.patient}</span>
                  <span className="text-slate-400 text-sm font-medium">{review.date}</span>
                  {review.status === 'Flagged' && (
                    <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2.5 py-1 rounded-lg flex items-center border border-rose-200 shadow-sm">
                      <AlertTriangle className="h-3 w-3 mr-1" /> Flagged
                    </span>
                  )}
                </div>
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} className={`h-4 w-4 mr-0.5 ${star <= review.rating ? 'fill-yellow-400 text-yellow-500' : 'text-slate-200 fill-slate-50'}`} />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed font-medium bg-slate-50/80 p-5 rounded-2xl border border-slate-100">
                  "{review.text}"
                </p>
              </div>
              <div className="flex flex-row md:flex-col items-center md:items-end space-x-3 md:space-x-0 md:space-y-3 w-full md:w-auto pt-2">
                <button className="flex-1 md:flex-none w-full bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-2.5 px-6 rounded-xl text-sm transition-all shadow-sm">
                  Reply
                </button>
                <button className="flex-1 md:flex-none w-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold py-2.5 px-6 rounded-xl text-sm transition-all border border-rose-100 flex items-center justify-center">
                  <Trash2 className="h-4 w-4 mr-1.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageFeedback;
