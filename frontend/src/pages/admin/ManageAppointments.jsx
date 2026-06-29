import React, { useState } from 'react';
import { Check, X, Calendar, Clock, MoreVertical } from 'lucide-react';

const ManageAppointments = () => {
  const [filter, setFilter] = useState('All');

  const appointments = [
    { id: 'APT-801', patient: 'John Doe', doctor: 'Dr. Sarah Johnson', date: 'Oct 25, 2026', time: '10:00 AM', type: 'Consultation', status: 'Pending' },
    { id: 'APT-802', patient: 'Emma Wilson', doctor: 'Dr. Michael Chen', date: 'Oct 25, 2026', time: '11:30 AM', type: 'Therapy', status: 'Approved' },
    { id: 'APT-803', patient: 'Michael Brown', doctor: 'Dr. Emily Davis', date: 'Oct 26, 2026', time: '09:00 AM', type: 'Follow-up', status: 'Pending' },
    { id: 'APT-804', patient: 'Sarah Davis', doctor: 'Dr. Sarah Johnson', date: 'Oct 26, 2026', time: '02:00 PM', type: 'Consultation', status: 'Rejected' },
    { id: 'APT-805', patient: 'James Taylor', doctor: 'Dr. James Wilson', date: 'Oct 27, 2026', time: '10:00 AM', type: 'Therapy', status: 'Approved' },
  ];

  const filteredAppointments = filter === 'All' 
    ? appointments 
    : appointments.filter(a => a.status === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Manage Appointments</h1>
          <p className="text-slate-500 font-medium mt-1">Review, approve, reject, or reschedule clinic bookings.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Tabs / Filters */}
        <div className="p-3 border-b border-slate-100 bg-slate-50/80 flex space-x-2 overflow-x-auto">
          {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
            <button 
              key={status}
              onClick={() => setFilter(status)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                filter === status 
                  ? 'bg-white text-indigo-700 shadow-sm border border-slate-200 scale-105' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50 border border-transparent'
              }`}
            >
              {status} Bookings
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-bold border-b border-slate-100">Appt ID</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Patient</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Assigned To</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Schedule</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Status</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.map((appt) => (
                <tr key={appt.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-slate-400 whitespace-nowrap group-hover:text-indigo-600 transition-colors">
                    {appt.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-extrabold text-slate-900">{appt.patient}</div>
                    <div className="text-xs text-slate-500 font-bold mt-1 bg-slate-100 inline-block px-2 py-0.5 rounded border border-slate-200" >{appt.type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-bold text-indigo-700 text-sm">
                    {appt.doctor}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col space-y-1.5 text-sm font-bold text-slate-700">
                      <span className="flex items-center"><Calendar className="h-4 w-4 mr-2 text-indigo-400"/> {appt.date}</span>
                      <span className="flex items-center"><Clock className="h-4 w-4 mr-2 text-rose-400"/> {appt.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${
                      appt.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                      appt.status === 'Rejected' ? 'bg-rose-50 text-rose-700 border-rose-200' : 
                      'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {appt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    {appt.status === 'Pending' ? (
                      <div className="flex items-center justify-end space-x-2">
                        <button className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:scale-105 rounded-xl text-xs font-bold transition-all border border-emerald-200 shadow-sm" title="Approve">
                          Approve
                        </button>
                        <button className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 hover:scale-105 rounded-xl text-xs font-bold transition-all border border-rose-200 shadow-sm" title="Reject">
                          Reject
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="text-indigo-600 hover:text-indigo-800 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 px-3 py-1.5 rounded-lg text-xs font-bold mr-2 transition-colors shadow-sm">Reschedule</button>
                         <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                           <MoreVertical className="h-4 w-4" />
                         </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500 font-medium text-lg">
                    No {filter.toLowerCase()} appointments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageAppointments;
