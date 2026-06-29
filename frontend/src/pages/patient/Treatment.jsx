import React from 'react';
import { Activity, PlayCircle, Info, Coffee } from 'lucide-react';

const Treatment = () => {
  const exercises = [
    {
      id: 1,
      title: 'Lower Back stretches',
      duration: '10 Mins',
      frequency: '2x Daily',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400&h=300',
      description: 'Gently stretch your lower back to relieve tension and improve flexibility.'
    },
    {
      id: 2,
      title: 'Core Strengthening',
      duration: '15 Mins',
      frequency: '1x Daily',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400&h=300',
      description: 'Engage core muscles to provide better support for your spine.'
    },
    {
      id: 3,
      title: 'Shoulder Mobility',
      duration: '5 Mins',
      frequency: 'As needed',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400&h=300',
      description: 'Rotations and extensions to reduce stiffness in the shoulder joints.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Treatments & Exercises</h1>
        <p className="text-gray-500 text-lg">Your personalized recovery plan prescribed by Dr. Sarah Johnson.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Exercises */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold flex items-center text-gray-900 mb-6">
              <Activity className="h-6 w-6 text-blue-600 mr-3" /> Daily Recovery Exercises
            </h2>
            
            <div className="space-y-6">
              {exercises.map((ex) => (
                <div key={ex.id} className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row bg-white">
                  <div className="w-full sm:w-1/3 relative h-48 sm:h-auto overflow-hidden">
                    <img src={ex.image} alt={ex.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <PlayCircle className="h-12 w-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer shadow-lg rounded-full" />
                    </div>
                  </div>
                  <div className="w-full sm:w-2/3 p-6 flex flex-col justify-center bg-gray-50/30">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{ex.title}</h3>
                      <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">{ex.duration}</span>
                    </div>
                    <p className="text-sm font-bold text-indigo-600 mb-3">{ex.frequency}</p>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{ex.description}</p>
                    <button className="text-blue-600 font-bold text-sm flex items-center hover:underline w-max">
                      View Full Instructions
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Instructions & Advice */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-[2rem] p-8 border border-blue-100 shadow-sm">
            <h2 className="text-xl font-bold flex items-center text-gray-900 mb-5">
              <Info className="h-6 w-6 text-indigo-600 mr-3" /> Therapy Instructions
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="h-2 w-2 rounded-full bg-indigo-500 mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700 text-sm font-medium leading-relaxed">Perform exercises on a firm but comfortable surface (like a yoga mat).</p>
              </li>
              <li className="flex items-start">
                <div className="h-2 w-2 rounded-full bg-indigo-500 mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700 text-sm font-medium leading-relaxed">Stop immediately if you feel sharp pain. Mild discomfort is normal.</p>
              </li>
              <li className="flex items-start">
                <div className="h-2 w-2 rounded-full bg-indigo-500 mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700 text-sm font-medium leading-relaxed">Breathe consistently; never hold your breath during stretches.</p>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold flex items-center text-gray-900 mb-5">
              <Coffee className="h-6 w-6 text-orange-500 mr-3" /> Post-Treatment Advice
            </h2>
            <div className="bg-orange-50 border border-orange-100 p-5 rounded-2xl">
              <p className="text-sm text-gray-800 leading-relaxed mb-4">
                <strong className="text-orange-800">Heat/Ice Therapy:</strong> Apply an ice pack for 15 minutes to reduce any inflammation after your routine. 
              </p>
              <p className="text-sm text-gray-800 leading-relaxed">
                <strong className="text-orange-800">Rest:</strong> Ensure you get at least 7 hours of sleep to completely heal and rebuild muscle tissue.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Treatment;
