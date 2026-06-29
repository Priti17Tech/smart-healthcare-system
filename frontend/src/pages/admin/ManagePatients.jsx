import React, { useState } from 'react';
import { Search, Edit, Trash2, Plus, UserPlus, FileText } from 'lucide-react';

const ManagePatients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const patients = [
    { id: 'P-1001', name: 'John Doe', age: 34, gender: 'Male', contact: '+1 (555) 123-4567', lastVisit: 'Oct 15, 2026', status: 'Active' },
    { id: 'P-1002', name: 'Emma Wilson', age: 28, gender: 'Female', contact: '+1 (555) 987-6543', lastVisit: 'Oct 20, 2026', status: 'Active' },
    { id: 'P-1003', name: 'Michael Brown', age: 45, gender: 'Male', contact: '+1 (555) 456-7890', lastVisit: 'Sep 05, 2026', status: 'Inactive' },
    { id: 'P-1004', name: 'Sarah Davis', age: 52, gender: 'Female', contact: '+1 (555) 234-5678', lastVisit: 'Oct 22, 2026', status: 'Active' },
    { id: 'P-1005', name: 'James Taylor', age: 39, gender: 'Male', contact: '+1 (555) 876-5432', lastVisit: 'Aug 12, 2026', status: 'Inactive' },
  ];

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Manage Patients</h1>
          <p className="text-slate-500 font-medium mt-1">View, search, and update patient records.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md transform hover:-translate-y-0.5 flex items-center w-full md:w-auto justify-center">
          <UserPlus className="h-5 w-5 mr-2" />
          Add New Patient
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
              placeholder="Search by ID or Patient Name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all shadow-sm text-sm font-medium"
            />
          </div>
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors flex-1 sm:flex-none">
              Filter
            </button>
            <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors flex-1 sm:flex-none">
              Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-bold border-b border-slate-100">Patient ID</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Patient Info</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Contact</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Last Visit</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100">Status</th>
                <th className="px-6 py-4 font-bold border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-indigo-600 whitespace-nowrap">
                    {patient.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-bold text-slate-900">{patient.name}</div>
                    <div className="text-xs text-slate-500 mt-1 font-medium">{patient.gender}, {patient.age} yrs</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium whitespace-nowrap">
                    {patient.contact}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium whitespace-nowrap">
                    {patient.lastVisit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                      patient.status === 'Active' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-transparent hover:border-indigo-100" title="View Records">
                        <FileText className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Edit Patient">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100" title="Delete Patient">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500 font-medium text-lg">
                    No patients found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between text-sm text-slate-500 font-medium gap-4">
          <div>Showing 1 to {filteredPatients.length} of {patients.length} entries</div>
          <div className="flex items-center space-x-2">
            <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-white hover:text-indigo-600 transition-colors font-bold disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm font-bold shadow-indigo-600/20">1</button>
            <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-white hover:text-indigo-600 transition-colors font-bold disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagePatients;
