import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  PhoneCall, 
  Info, 
  Stethoscope,
  Activity,
  Users,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Target,
  Heart,
  CheckCircle,
  Shield,
  Zap,
  Brain,
  Bone
} from 'lucide-react';
import heroImage from '../assets/hero_image.png';

const Home = () => {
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

  const whyChooseUs = [
    {
      title: 'Expert Doctors',
      description: 'Our team comprises qualified and experienced specialists.',
      icon: <Users className="h-6 w-6 text-purple-600" />,
    },
    {
      title: 'Advanced Modalities',
      description: 'We use the latest medical tools like IFT, EMS, and US for better results.',
      icon: <Zap className="h-6 w-6 text-pink-600" />,
    },
    {
      title: 'Holistic Care',
      description: 'We prioritize your long-term health with a personalized first approach.',
      icon: <Heart className="h-6 w-6 text-rose-600" />,
    },
    {
      title: 'Certified Clinics',
      description: 'Fully equipped and verified world-class clinical facilities.',
      icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />,
    },
  ];

  const servicesPreview = [
    {
      title: 'Manual Therapy',
      description: 'Expert hands-on mobilization for joint mobility and soft tissue repair.',
      icon: <Activity className="h-8 w-8 text-white" />,
      color: 'bg-purple-600',
    },
    {
      title: 'Stroke Rehab',
      description: 'Intensive neurological support to regain movement following a stroke.',
      icon: <Brain className="h-8 w-8 text-white" />,
      color: 'bg-pink-600',
    },
    {
      title: 'TKR Rehabilitation',
      description: 'Specialized post-Knee Replacement recovery and strength training.',
      icon: <Bone className="h-8 w-8 text-white" />,
      color: 'bg-indigo-600',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-gradient-to-br from-purple-50 via-white to-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="sm:text-center lg:col-span-6 lg:text-left">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-100/50 text-purple-700 text-sm font-black mb-8 border border-purple-200 shadow-sm animate-fade-in uppercase tracking-widest text-[10px]">
                <Shield className="h-4 w-4 mr-2" />
                The Resilience PhysioHub & Rehab Care
              </div>
              <h1 className="text-4xl tracking-tighter font-black text-gray-900 sm:text-5xl md:text-7xl mb-8 leading-[1.1] uppercase italic">
                Your Path to <span className="text-gradient-brand">Peak Mobility</span>.
              </h1>
              <p className="text-lg text-gray-600 sm:text-xl mb-12 leading-relaxed md:pr-10 font-bold uppercase tracking-tight opacity-70">
                Experience world-class physiotherapy with The Resilience PhysioHub & Rehab Care. From advanced IFT/EMS modalities to specialized neurological recovery.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center px-10 py-5 border border-transparent text-base font-black rounded-2xl text-white gradient-brand hover:opacity-90 transition-all shadow-xl shadow-purple-600/20 transform hover:-translate-y-1"
                >
                  <Calendar className="mr-3 h-5 w-5" />
                  Book Appointment
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-10 py-5 border-2 border-gray-100 text-base font-black rounded-2xl text-gray-700 bg-white hover:bg-gray-50 transition-all"
                >
                  <PhoneCall className="mr-3 h-5 w-5" />
                  Request Callback
                </Link>
              </div>
            </div>
            
            <div className="relative mt-16 lg:mt-0 lg:col-span-6">
              <div className="relative mx-auto w-full rounded-[4rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(147,51,234,0.15)] ring-1 ring-black ring-opacity-5">
                <img
                  className="w-full h-auto object-cover transform hover:scale-110 transition-transform duration-[2000ms] ease-out"
                  src={heroImage}
                  alt="PhysioHub care team"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
             {whyChooseUs.map((item, i) => (
                <div key={i} className="group p-8 rounded-[2.5rem] bg-gray-50 hover:bg-white border border-transparent hover:border-purple-100 hover:shadow-2xl transition-all duration-500">
                  <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 w-max group-hover:scale-110 group-hover:rotate-6 transition-all">{item.icon}</div>
                  <h4 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tight italic">{item.title}</h4>
                  <p className="text-gray-500 font-bold text-sm leading-relaxed">{item.description}</p>
                </div>
             ))}
           </div>
        </div>
      </section>

      {/* About Us Integration */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center mb-24">
            <div className="relative rounded-[4rem] overflow-hidden shadow-2xl h-[600px] border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="PhysioHub Clinic" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-purple-600/5 backdrop-blur-[1px]"></div>
              <div className="absolute bottom-10 left-10 right-10 bg-white/95 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/50 shadow-2xl overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 gradient-brand opacity-10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:opacity-20 transition-opacity"></div>
                <div className="flex items-center mb-6">
                  <div className="h-12 w-12 gradient-brand rounded-2xl flex items-center justify-center mr-5 shadow-lg group-hover:rotate-12 transition-transform">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-2xl font-black text-gray-900 tracking-tight italic uppercase">Clinical Excellence</h4>
                </div>
                <p className="text-gray-600 font-bold text-base leading-relaxed uppercase tracking-tight opacity-80 italic">Helping patients reclaim their lives for 14 years with advanced therapeutic interventions.</p>
              </div>
            </div>

            <div className="mt-16 lg:mt-0">
              <h2 className="text-purple-600 font-black tracking-[0.3em] uppercase text-[10px] mb-6">PhysioHub Legacy</h2>
              <h3 className="text-4xl md:text-6xl font-black text-gray-900 mb-10 leading-none uppercase italic tracking-tighter">
                Redefining <br/><span className="text-gradient-brand">Recovery Science</span>.
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-12 font-bold uppercase tracking-tight opacity-70">
                Founded on the principle of precision care, PhysioHub combines traditional manual therapies with breakthrough modalities like IFT and EMS.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-4 group">
                  <div className="h-12 w-12 bg-purple-100/50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-600 transition-all">
                    <Target className="h-6 w-6 text-purple-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 uppercase tracking-tight italic">Our Mission</h4>
                  <p className="text-gray-500 font-bold text-sm leading-relaxed">Evidence-based physiotherapy that accelerates recovery through specialized exercises.</p>
                </div>
                <div className="space-y-4 group">
                  <div className="h-12 w-12 bg-pink-100/50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-pink-600 transition-all">
                    <Heart className="h-6 w-6 text-pink-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 uppercase tracking-tight italic">Our Vision</h4>
                  <p className="text-gray-500 font-bold text-sm leading-relaxed">Setting new global standards in neurological and cardiac rehabilitation care.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-24">
            <h2 className="text-purple-600 font-black tracking-[0.3em] uppercase text-[10px] mb-6">Expert Catalog</h2>
            <h3 className="text-4xl md:text-6xl font-black text-gray-900 leading-none mb-10 uppercase italic tracking-tighter">
              Specialized Care <br/> For Every Condition.
            </h3>
            <Link to="/services" className="inline-flex items-center text-purple-600 font-black hover:gap-4 transition-all uppercase text-sm tracking-widest border-b-4 border-purple-100 pb-2">
               Explore Full Catalog <ArrowRight className="ml-3 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {servicesPreview.map((service, index) => (
              <div key={index} className="relative group rounded-[3.5rem] overflow-hidden shadow-lg hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 hover:-translate-y-4 transform">
                <div className={`p-14 h-full ${service.color} text-white flex flex-col justify-between relative z-20 group-hover:scale-105 transition-transform duration-700`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div>
                    <div className="mb-14 bg-white text-gray-900 shadow-xl inline-block p-6 rounded-[1.5rem] transform group-hover:rotate-12 transition-transform">
                      {service.icon}
                    </div>
                    <h3 className="text-3xl font-black mb-6 uppercase tracking-tight italic">{service.title}</h3>
                    <p className="text-white/90 text-lg font-black leading-relaxed mb-12 uppercase tracking-tight opacity-80 italic">
                      {service.description}
                    </p>
                  </div>
                  <Link to="/doctors" className="inline-flex items-center text-white font-black group-hover:gap-4 transition-all uppercase tracking-widest text-xs italic">
                    Find Specialist <ArrowRight className="ml-3 h-5 w-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-24 animate-fade-in">
            <h2 className="text-purple-600 font-black tracking-[0.3em] uppercase text-[10px] mb-6">Elite Specialists</h2>
            <h3 className="text-5xl font-black text-gray-900 mb-8 uppercase italic tracking-tighter leading-tight">Our Compassionate Team</h3>
            <p className="text-gray-500 font-bold uppercase text-xs tracking-widest italic">Experience leads the way in every therapy session.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 group border-b-8 border-b-transparent hover:border-b-purple-600">
                <div className="relative h-96 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 w-full p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="text-2xl font-black text-white mb-2 tracking-tight uppercase italic">{member.name}</h4>
                    <p className="text-purple-400 font-black text-xs uppercase tracking-widest">{member.role}</p>
                  </div>
                </div>
                <div className="p-10">
                  <p className="text-gray-500 text-sm font-black leading-relaxed italic border-l-4 border-purple-100 pl-6 uppercase tracking-tight opacity-70">"{member.bio}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto bg-gray-950 rounded-[5rem] p-16 md:p-32 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] text-center group">
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] -mr-96 -mt-96 group-hover:opacity-20 transition-opacity duration-1000"></div>
             <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[100px] -ml-64 -mb-64 group-hover:opacity-20 transition-opacity duration-1000"></div>
             
             <div className="relative z-10">
                <h2 className="text-5xl md:text-8xl font-black text-white mb-12 leading-[0.9] uppercase tracking-tighter italic">
                  Reclaim your <br /> <span className="text-gradient-brand">Performance</span>.
                </h2>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                  <Link
                    to="/doctors"
                    className="w-full sm:w-auto px-16 py-7 bg-white text-purple-700 font-black rounded-[2.5rem] hover:bg-purple-50 transition-all shadow-2xl transform hover:scale-110 flex items-center justify-center uppercase tracking-widest text-sm"
                  >
                    <Calendar className="mr-3 h-6 w-6" />
                    Book Now
                  </Link>
                </div>
             </div>
          </div>
      </section>

    </div>
  );
};

export default Home;
