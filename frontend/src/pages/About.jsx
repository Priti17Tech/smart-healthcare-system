import React from 'react';
import { Shield, Target, Heart, Activity, CheckCircle } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Lead Physiotherapist',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
      bio: 'With 15+ years of experience in orthopedic rehabilitation, Dr. Johnson leads our clinical team with a focus on evidence-based recovery.',
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Sports Injury Specialist',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
      bio: 'A former athlete who specializes in sports medicine, Dr. Chen helps professionals and amateurs safely return to peak performance.',
    },
    {
      name: 'Dr. Emily Davis',
      role: 'Neurological Rehab Expert',
      image: 'https://images.unsplash.com/photo-1594824436998-d0532ff87018?auto=format&fit=crop&q=80&w=300&h=300',
      bio: 'Dr. Davis is dedicated to helping patients regain mobility and independence following neurological conditions and strokes.',
    },
    {
      name: 'Dr. James Wilson',
      role: 'Spine & Posture Specialist',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
      bio: 'Focusing on chronic back pain and posture correction, Dr. Wilson utilizes modern spinal decompression techniques for lasting relief.',
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* 1. Hero / Clinic Background */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-blue-50/50 skew-y-3 transform origin-bottom-left z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
            <Shield className="h-4 w-4 mr-2" />
            Established in 2010
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-8">
            The Story Behind <span className="text-blue-600">PhysioHub</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            PhysioHub began with a simple but powerful idea: that everyone deserves a life free from pain and movement limitations. For over a decade, our clinic has been at the forefront of modern rehabilitation, blending compassionate care with cutting-edge medical science to help thousands of patients regain their strength, mobility, and confidence.
          </p>
        </div>
      </section>

      {/* 2. Mission and Vision */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Mission */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-10 lg:p-14 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 text-white/10 group-hover:scale-110 transition-transform duration-500">
                <Target size={200} />
              </div>
              <div className="relative z-10">
                <div className="bg-white/20 inline-flex p-4 rounded-2xl backdrop-blur-md mb-8">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-blue-50 text-lg leading-relaxed">
                  To provide patient-centric, evidence-based physiotherapy that accelerates recovery and prevents future injuries. We strive to empower our patients through education, personalized treatment plans, and continuous support.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-[2.5rem] p-10 lg:p-14 border border-gray-100 shadow-xl relative overflow-hidden group hover:border-blue-100 transition-colors">
              <div className="absolute -right-10 -top-10 text-gray-50 group-hover:scale-110 transition-transform duration-500">
                <Heart size={200} />
              </div>
              <div className="relative z-10">
                <div className="bg-blue-50 inline-flex p-4 rounded-2xl mb-8">
                  <Heart className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To be the leading global network of rehabilitation centers known for excellence in care, technological innovation, and outstanding patient outcomes. We envision a world seamlessly combining proactive physical therapy and everyday healthcare.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Physiotherapy Importance */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0">
              <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">Why it matters</h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
                The Crucial Role of Physiotherapy
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Physical therapy goes beyond just treating injuries—it is about restoring harmony to your body's mechanics. Whether you're recovering from surgery, managing a chronic condition, or aiming to improve athletic performance, physiotherapy provides a safe, non-invasive path to long-term wellness.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900">Pain Management</h4>
                    <p className="mt-2 text-gray-600">Therapeutic exercises and manual therapy techniques can relieve pain and restore muscle function, reducing the need for opioids.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900">Avoid Surgery</h4>
                    <p className="mt-2 text-gray-600">If physical therapy helps eliminate pain or heal from an injury, surgery may not be needed, saving you time, risk, and expensive medical costs.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-xl font-bold text-gray-900">Improve Mobility</h4>
                    <p className="mt-2 text-gray-600">Regardless of age, if you have trouble standing, walking or moving, physical therapy can greatly improve your ability to move comfortably.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800&h=600" 
                alt="Physiotherapy session" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/10"></div>
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center">
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900">98%</p>
                  <p className="text-sm text-gray-500 font-medium">Recovery Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Team Introduction */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">Meet The Experts</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
              Our Compassionate Team
            </h3>
            <p className="text-lg text-gray-600">
              Behind every successful recovery is a dedicated professional. Get to know the experienced practitioners who are committed to your health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                    <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                    <p className="text-blue-200 font-medium text-sm">{member.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
