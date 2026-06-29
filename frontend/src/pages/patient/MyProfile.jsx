import React, { useState } from 'react';
import { User, Mail, Phone, Activity, FileText, CheckCircle2, Save } from 'lucide-react';

const MyProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    age: '34',
    gender: 'Male',
    bloodGroup: 'O+',
    address: '123 Meadow Lane, Apt 4B, New York, NY 10001',
    medicalHistory: 'Mild asthma, occasional lower back pain.',
    emergencyContact: 'Jane Doe (+1 555-987-6543)',
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Mock save logic
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-500 text-lg">Manage your personal information and medical history.</p>
        </div>
        {!isEditing ? (
          <button 
            onClick={() => setIsEditing(true)}
            className="bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold px-6 py-3 rounded-xl transition-colors shadow-sm"
          >
            Edit Profile
          </button>
        ) : (
          <button 
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl transition-all flex items-center shadow-md transform hover:-translate-y-1"
          >
            <Save className="h-5 w-5 mr-2" /> Save Changes
          </button>
        )}
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center sm:items-start relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10 w-32 h-32 rounded-full border-4 border-white/30 overflow-hidden mb-6 sm:mb-0 sm:mr-8 bg-blue-100 flex items-center justify-center flex-shrink-0 shadow-lg">
             <User className="h-16 w-16 text-blue-500" />
          </div>
          <div className="relative z-10 text-center sm:text-left flex-1 mt-2">
            <h2 className="text-3xl font-extrabold mb-3">{profile.firstName} {profile.lastName}</h2>
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-blue-100 space-y-2 sm:space-y-0 sm:space-x-6 mb-5">
              <span className="flex items-center font-medium"><User className="h-4 w-4 mr-2"/> {profile.gender}, {profile.age} yrs</span>
              <span className="flex items-center font-medium"><Activity className="h-4 w-4 mr-2"/> Blood: {profile.bloodGroup}</span>
            </div>
            <div className="inline-flex items-center bg-white/20 px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-sm border border-white/30 shadow-sm">
              <CheckCircle2 className="h-4 w-4 mr-2 text-green-300" /> Account Verified
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          
          {/* Personal Information */}
          <div className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <User className="h-5 w-5 text-blue-600 mr-3" /> Personal Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                {isEditing ? (
                  <input type="text" name="firstName" value={profile.firstName} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                ) : (
                  <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.firstName}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                {isEditing ? (
                  <input type="text" name="lastName" value={profile.lastName} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                ) : (
                  <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.lastName}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Age</label>
                {isEditing ? (
                  <input type="number" name="age" value={profile.age} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                ) : (
                  <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.age}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                {isEditing ? (
                  <select name="gender" value={profile.gender} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none appearance-none">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.gender}</div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-10 pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Phone className="h-5 w-5 text-blue-600 mr-3" /> Contact Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                {isEditing ? (
                  <input type="email" name="email" value={profile.email} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                ) : (
                  <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.email}</div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                {isEditing ? (
                  <input type="tel" name="phone" value={profile.phone} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                ) : (
                  <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.phone}</div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
              {isEditing ? (
                <textarea name="address" value={profile.address} onChange={handleChange} rows="2" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none resize-none" />
              ) : (
                <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-800 font-medium">{profile.address}</div>
              )}
            </div>
          </div>

          {/* Medical Information */}
          <div className="pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <FileText className="h-5 w-5 text-blue-600 mr-3" /> Medical Summary
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Basic Medical History / Issues</label>
                {isEditing ? (
                  <textarea name="medicalHistory" value={profile.medicalHistory} onChange={handleChange} rows="3" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none resize-none" />
                ) : (
                  <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-xl text-blue-900 font-medium leading-relaxed">{profile.medicalHistory}</div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Emergency Contact</label>
                {isEditing ? (
                  <input type="text" name="emergencyContact" value={profile.emergencyContact} onChange={handleChange} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
                ) : (
                  <div className="p-4 bg-red-50/50 border border-red-100 rounded-xl text-red-900 font-medium">{profile.emergencyContact}</div>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
