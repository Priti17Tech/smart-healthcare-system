import React, { useState } from 'react';
import { Calendar, Clock, Star, MapPin, Search, Filter, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Doctors = () => {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialization: 'Orthopedic Physiotherapist',
      experience: '15 Years Experience',
      timings: 'Mon-Fri, 9:00 AM - 5:00 PM',
      rating: 4.9,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
      location: 'Downtown Clinic',
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialization: 'Sports Medicine Specialist',
      experience: '12 Years Experience',
      timings: 'Mon, Wed, Fri, 10:00 AM - 6:00 PM',
      rating: 4.8,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
      location: 'Westside Rehab Center',
    },
    {
      id: 3,
      name: 'Dr. Emily Davis',
      specialization: 'Neurological Rehab Expert',
      experience: '10 Years Experience',
      timings: 'Tue-Sat, 8:00 AM - 4:00 PM',
      rating: 5.0,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1594824436998-d0532ff87018?auto=format&fit=crop&q=80&w=300&h=300',
      location: 'Downtown Clinic',
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialization: 'Spine & Posture Specialist',
      experience: '8 Years Experience',
      timings: 'Mon-Thu, 9:00 AM - 3:00 PM',
      rating: 4.7,
      reviews: 82,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
      location: 'North Campus Facility',
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-20">
      
      {/* Header Section */}
      <section className="bg-gradient-to-b from-purple-50 to-white pb-16 pt-12 md:pb-24 overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-100/50 text-purple-700 text-sm font-black mb-6 shadow-sm border border-purple-200">
            <Shield className="h-4 w-4 mr-2" />
            Verified Medical Professionals
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-8 leading-tight">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Specialist</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            Book an appointment with our elite physiotherapists and specialists. We are here to provide the most advanced care tailored uniquely to your needs.
          </p>
          
          {/* Search/Filter Bar */}
          <div className="max-w-3xl mx-auto bg-white p-2 rounded-full shadow-[0_20px_50px_rgba(147,51,234,0.1)] border border-gray-100 flex flex-col sm:flex-row items-center transform transition-all hover:shadow-2xl">
            <div className="flex-1 flex items-center px-8 py-3 w-full border-b sm:border-b-0 sm:border-r border-gray-50">
              <Search className="h-6 w-6 text-gray-400 mr-4" />
              <input 
                type="text" 
                placeholder="Search by name or specialty..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 text-lg outline-none font-bold"
              />
            </div>
            <div className="px-4 py-2 w-full sm:w-auto mt-2 sm:mt-0">
              <button className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white px-10 py-4 rounded-full font-black transition-all shadow-md transform hover:-translate-y-1 flex items-center justify-center text-lg">
                <Filter className="h-5 w-5 mr-3" />
                Filter
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-32">
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tight">No specialists found</h2>
            <p className="text-gray-500 text-lg font-bold">Try adjusting your search terms.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 group flex flex-col transform hover:-translate-y-2">
                <div className="relative h-80 overflow-hidden">
                  <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center shadow-lg">
                    <Star className="h-4 w-4 text-orange-400 mr-2 fill-current" />
                    <span className="font-extrabold text-gray-900">{doctor.rating}</span>
                    <span className="text-gray-500 text-xs font-bold ml-1">({doctor.reviews}) reviews</span>
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-6 flex-1">
                    <h3 className="text-2xl font-black text-gray-900 group-hover:text-purple-600 transition-colors mb-2 uppercase tracking-tight leading-tight">{doctor.name}</h3>
                    <p className="text-purple-600 font-black text-sm uppercase tracking-widest">{doctor.specialization}</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center text-gray-600 bg-gray-50/50 p-4 rounded-xl group-hover:bg-purple-50 transition-colors">
                      <Star className="h-5 w-5 text-purple-500 mr-4" />
                      <span className="font-bold text-sm">{doctor.experience}</span>
                    </div>
                    <div className="flex items-center text-gray-600 bg-gray-50/50 p-4 rounded-xl group-hover:bg-purple-50 transition-colors">
                      <Clock className="h-5 w-5 text-pink-500 mr-4" />
                      <span className="font-bold text-sm">{doctor.timings}</span>
                    </div>
                    <div className="flex items-center text-gray-600 bg-gray-50/50 p-4 rounded-xl group-hover:bg-purple-50 transition-colors">
                      <MapPin className="h-5 w-5 text-indigo-500 mr-4" />
                      <span className="font-bold text-sm">{doctor.location}</span>
                    </div>
                  </div>
                  
                  <Link 
                    to="/signup" 
                    className="w-full bg-purple-50 group-hover:gradient-brand text-purple-600 group-hover:text-white font-black py-5 rounded-2xl transition-all duration-300 flex items-center justify-center transform group-hover:shadow-xl shadow-purple-600/10"
                  >
                    <Calendar className="h-5 w-5 mr-3" />
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default Doctors;
