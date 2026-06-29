import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Video, CheckCircle, XCircle } from 'lucide-react';

const MyAppointments = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Orthopedic Physiotherapy',
      date: 'Oct 24, 2026',
      time: '02:30 PM',
      type: 'Online Consultation',
      status: 'Confirmed'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Sports Medicine',
      date: 'Nov 02, 2026',
      time: '10:00 AM',
      type: 'In-Clinic Visit',
      status: 'Pending'
    }
  ];

  const pastAppointments = [
    {
      id: 3,
      doctor: 'Dr. Emily Davis',
      specialty: 'Initial Assessment',
      date: 'Sep 15, 2026',
      time: '11:00 AM',
      type: 'In-Clinic Visit',
      status: 'Completed'
    },
    {
      id: 4,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Follow-up Session',
      date: 'Aug 20, 2026',
      time: '03:45 PM',
      type: 'Online Consultation',
      status: 'Completed'
    }
  ];

  const handleCancel = (id) => {
    // Mock cancellation logic
    alert(`Request cancellation for appointment ID: ${id}`);
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">My Appointments</h1>
          <p className="text-gray-500 text-lg">Manage your upcoming visits and view past records.</p>
        </div>
        <button className="mt-4 sm:mt-0 bg-blue-50 text-blue-600 font-extrabold px-6 py-3 rounded-xl hover:bg-blue-100 transition-colors shadow-sm">
          Download Records
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8 space-x-8">
        <button 
          onClick={() => setActiveTab('upcoming')}
          className={`pb-4 font-extrabold text-lg transition-colors relative ${activeTab === 'upcoming' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-700'}`}
        >
          Upcoming (2)
          {activeTab === 'upcoming' && <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-t-full"></span>}
        </button>
        <button 
          onClick={() => setActiveTab('past')}
          className={`pb-4 font-extrabold text-lg transition-colors relative ${activeTab === 'past' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-700'}`}
        >
          Past Appointments
          {activeTab === 'past' && <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-t-full"></span>}
        </button>
      </div>

      {/* Appointment List */}
      <div className="space-y-6">
        {activeTab === 'upcoming' && upcomingAppointments.map((appt) => (
          <div key={appt.id} className="bg-white rounded-[2rem] p-6 lg:p-8 flex flex-col md:flex-row justify-between items-start md:items-center shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
            
            <div className="flex items-start mb-6 md:mb-0 w-full md:w-auto">
              <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl mr-6 hidden sm:block shadow-sm">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-1">
                  <h3 className="text-xl font-extrabold text-gray-900 mr-3">{appt.doctor}</h3>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${appt.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {appt.status}
                  </span>
                </div>
                <p className="text-blue-600 font-bold mb-5">{appt.specialty}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700 font-medium">
                  <div className="flex items-center bg-gray-50 border border-gray-100 p-3 rounded-xl shadow-sm">
                    <Calendar className="h-4 w-4 mr-2 text-indigo-500" /> {appt.date}
                  </div>
                  <div className="flex items-center bg-gray-50 border border-gray-100 p-3 rounded-xl shadow-sm">
                    <Clock className="h-4 w-4 mr-2 text-rose-500" /> {appt.time}
                  </div>
                  <div className="flex items-center bg-gray-50 border border-gray-100 p-3 rounded-xl shadow-sm sm:col-span-2">
                    {appt.type === 'Online Consultation' ? <Video className="h-4 w-4 mr-2 text-emerald-500" /> : <MapPin className="h-4 w-4 mr-2 text-orange-500" />}
                    {appt.type}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-row md:flex-col space-x-3 md:space-x-0 md:space-y-3 w-full md:w-48 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
              <button className="flex-1 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md transform hover:-translate-y-1">
                Reschedule
              </button>
              <button 
                onClick={() => handleCancel(appt.id)}
                className="flex-1 w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold py-3 px-4 rounded-xl transition-all border border-red-100 flex items-center justify-center transform hover:-translate-y-1"
              >
                <XCircle className="h-4 w-4 mr-2" /> Cancel
              </button>
            </div>
            
          </div>
        ))}

        {activeTab === 'past' && pastAppointments.map((appt) => (
          <div key={appt.id} className="bg-white rounded-[2rem] p-6 lg:p-8 flex flex-col md:flex-row justify-between items-start md:items-center border border-gray-100 opacity-80 hover:opacity-100 transition-opacity">
            
            <div className="flex items-start mb-6 md:mb-0 w-full md:w-auto">
              <div className="bg-gray-100 p-5 rounded-2xl mr-6 hidden sm:block">
                <CheckCircle className="h-8 w-8 text-gray-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-1">
                  <h3 className="text-xl font-bold text-gray-900 mr-3">{appt.doctor}</h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                    Completed
                  </span>
                </div>
                <p className="text-gray-500 font-semibold mb-5">{appt.specialty}</p>
                
                <div className="flex space-x-6 text-sm text-gray-700 font-medium bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" /> {appt.date} - {appt.time}
                  </div>
                  <div className="flex items-center pl-4 border-l border-gray-200">
                    {appt.type === 'Online Consultation' ? <Video className="h-4 w-4 mr-2 text-gray-400" /> : <MapPin className="h-4 w-4 mr-2 text-gray-400" />}
                    {appt.type}
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-48 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
              <button className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-3 px-4 rounded-xl transition-all">
                View Summary
              </button>
            </div>
            
          </div>
        ))}

        {activeTab === 'upcoming' && upcomingAppointments.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-gray-100">
            <Calendar className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No upcoming appointments</h3>
            <p className="text-gray-500">You don't have any scheduled visits right now.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default MyAppointments;
