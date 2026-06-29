import React, { useState } from 'react';
import { Search, Edit, Trash2, Plus, GripVertical, Activity } from 'lucide-react';

const ManageServices = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const services = [
    { id: 'SRV-01', name: 'General Consultation', category: 'Assessment', price: '$80', duration: '30 min', therapists: 8, status: 'Active' },
    { id: 'SRV-02', name: 'Physical Therapy Session', category: 'Treatment', price: '$120', duration: '60 min', therapists: 5, status: 'Active' },
    { id: 'SRV-03', name: 'Sports Injury Rehab', category: 'Specialized', price: '$150', duration: '60 min', therapists: 3, status: 'Active' },
    { id: 'SRV-04', name: 'Posture Correction', category: 'Therapy', price: '$90', duration: '45 min', therapists: 4, status: 'Active' },
    { id: 'SRV-05', name: 'Acupuncture', category: 'Alternative', price: '$110', duration: '45 min', therapists: 0, status: 'Inactive' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Manage Services</h1>
          <p className="text-slate-500 font-medium mt-1">Configure clinic offerings, pricing, and availability.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md shadow-indigo-600/20 transform hover:-translate-y-0.5 flex items-center w-full md:w-auto justify-center">
          <Plus className="h-5 w-5 mr-2" />
          Add New Service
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
              placeholder="Search services..."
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
                <th className="px-6 py-4 font-bold border-b border-slate-100 w-10"></th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Service Name</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Category</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Price & Duration</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Assigned Staff</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Status</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-4 py-4 cursor-move text-slate-300 hover:text-slate-500 transition-colors">
                    <GripVertical className="h-5 w-5" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center mr-3 border border-indigo-100">
                        <Activity className="h-5 w-5 text-indigo-600" />
                      </div>
                      <div className="font-extrabold text-slate-900">{service.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1.5 rounded-lg border border-slate-200 text-xs">{service.category}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{service.price}</span>
                      <span className="text-xs font-semibold text-slate-500 mt-0.5">{service.duration} per session</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-slate-700">{service.therapists} Specialists</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${
                      service.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-500 border-slate-200'
                    }`}>
                      {service.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 bg-white border border-transparent hover:border-indigo-100 rounded-lg transition-all" title="Edit Service">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-rose-600 hover:bg-rose-50 bg-white border border-transparent hover:border-rose-100 rounded-lg transition-all" title="Delete Service">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageServices;
