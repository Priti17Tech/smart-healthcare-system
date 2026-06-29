import React, { useState } from 'react';
import { Search, Edit, Trash2, Plus, Star } from 'lucide-react';

const ManagePhysiotherapists = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const therapists = [
    { id: 'D-201', name: 'Dr. Sarah Johnson', specialty: 'Orthopedics', cases: 345, rating: 4.9, status: 'Available' },
    { id: 'D-202', name: 'Dr. Michael Chen', specialty: 'Sports Medicine', cases: 289, rating: 4.8, status: 'On Leave' },
    { id: 'D-203', name: 'Dr. Emily Davis', specialty: 'Neurology', cases: 412, rating: 5.0, status: 'Available' },
    { id: 'D-204', name: 'Dr. James Wilson', specialty: 'Spine & Posture', cases: 156, rating: 4.7, status: 'Available' },
    { id: 'D-205', name: 'Dr. Olivia Martinez', specialty: 'Pediatrics', cases: 210, rating: 4.9, status: 'Available' },
  ];

  const filteredTherapists = therapists.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Manage Physiotherapists</h1>
          <p className="text-slate-500 font-medium mt-1">Add details, update information, or remove staff members.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md shadow-indigo-600/20 transform hover:-translate-y-0.5 flex items-center w-full md:w-auto justify-center">
          <Plus className="h-5 w-5 mr-2" />
          Add Therapist
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by Doctor Name or Specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-sm text-sm font-medium"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-bold border-b border-slate-100">Doctor ID</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Therapist Profile</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Specialization</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Cases Handled</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Status</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTherapists.map((therapist) => (
                <tr key={therapist.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-slate-500 whitespace-nowrap">
                    {therapist.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-slate-900 text-base mb-1">{therapist.name}</div>
                    <div className="flex items-center text-xs text-slate-500 font-bold bg-slate-100/50 inline-flex px-2 py-0.5 rounded border border-slate-200/50">
                       <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 mr-1.5" /> {therapist.rating} Rating
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-indigo-700 font-bold whitespace-nowrap">
                    <span className="bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">{therapist.specialty}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-bold whitespace-nowrap">
                    {therapist.cases} <span className="text-slate-400 font-medium ml-1">Patients</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${
                      therapist.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {therapist.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 bg-white border border-transparent hover:border-indigo-100 rounded-lg transition-all" title="Edit Details">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-rose-600 hover:bg-rose-50 bg-white border border-transparent hover:border-rose-100 rounded-lg transition-all" title="Remove Therapist">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredTherapists.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500 font-medium text-lg">
                    No therapists found matching your search.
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

export default ManagePhysiotherapists;
