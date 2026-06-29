import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Heart, 
  Stethoscope, 
  Users, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Target,
  Brain,
  Bone,
  Hand,
  Flame,
  UserCheck,
  Dna,
  HeartPulse,
  Syringe,
  Waves,
  Accessibility,
  Shield
} from 'lucide-react';

const Services = () => {
  const categories = [
    {
      title: 'Advanced Modalities',
      image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=1500&h=800',
      description: 'Cutting-edge clinical tools for deep tissue recovery and non-invasive pain management.',
      services: [
        { name: 'IFT / TENS / US', desc: 'Precision electrical and ultrasonic stimulation for deep tissue pain relief.', icon: <Waves className="h-6 w-6 text-purple-600" /> },
        { name: 'EMS Therapy', desc: 'Electrical Muscle Stimulation to accelerate recovery and prevent muscle atrophy.', icon: <Zap className="h-6 w-6 text-pink-600" /> },
        { name: 'Cupping Therapy', desc: 'Traditional suction therapy to increase blood flow and reduce muscle tension.', icon: <Dna className="h-6 w-6 text-indigo-600" /> },
        { name: 'Fire Cupping', desc: 'Ancient heat-based suction technique for deep myofascial release.', icon: <Flame className="h-6 w-6 text-orange-600" /> },
        { name: 'Dry Needling', desc: 'Thin needle insertion to release trigger points and soothe chronic muscle pain.', icon: <Syringe className="h-6 w-6 text-teal-600" /> },
        { name: 'Traction Therapy', desc: 'Mechanical Lumbar and Cervical traction for spinal decompression.', icon: <Accessibility className="h-6 w-6 text-purple-600" /> },
      ]
    },
    {
      title: 'Manual & Specialized Rehab',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1500&h=800',
      description: 'Hands-on clinical expertise tailored for postural correction and musculoskeletal repair.',
      services: [
        { name: 'Manual Therapy', desc: 'Hands-on techniques to manipulate joints and soft tissues for mobility.', icon: <Hand className="h-6 w-6 text-blue-500" /> },
        { name: 'Speech Therapy', desc: 'Specialized support for communication and swallowing disorders.', icon: <Brain className="h-6 w-6 text-rose-500" /> },
        { name: 'Soft Tissue Mobilization', desc: 'Targeted manipulation of muscles and fascia to break down scar tissue.', icon: <Activity className="h-6 w-6 text-purple-600" /> },
        { name: 'Exercise Therapy', desc: 'Customized movement programs designed to restore strength and function.', icon: <UserCheck className="h-6 w-6 text-indigo-500" /> },
        { name: 'Pelvic Floor Rehab', desc: 'Specialized exercises to strengthen and repair pelvic floor muscles.', icon: <ShieldCheck className="h-6 w-6 text-pink-500" /> },
      ]
    },
    {
      title: 'Condition-Specific Care',
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=1500&h=800',
      description: 'Comprehensive neurological and orthopedic coordination for complex clinical recovery.',
      services: [
        { name: 'Stroke Recovery', icon: <Brain className="h-6 w-6 text-purple-600" />, desc: 'Intensive neurological rehabilitation for post-stroke mobility.' },
        { name: 'Low Back Pain', icon: <Bone className="h-6 w-6 text-indigo-600" />, desc: 'Specialized focus on chronic lumbar pain and posture correction.' },
        { name: 'Spondylosis & Sciatica', icon: <Activity className="h-6 w-6 text-teal-600" />, desc: 'Management and treatment for spinal degeneration and nerve pain.' },
        { name: 'Joint Replacement (TKR)', icon: <Activity className="h-6 w-6 text-orange-600" />, desc: 'Comprehensive post-total knee replacement rehabilitation.' },
        { name: 'Post Surgery Rehab', icon: <UserCheck className="h-6 w-6 text-blue-600" />, desc: 'Surgical recovery plans to optimize tissue healing and strength.' },
        { name: 'Spinal Cord Injury', icon: <Accessibility className="h-6 w-6 text-red-600" />, desc: 'Advanced physical support for patients with spinal neural damage.' },
        { name: 'Arthritis & Parkinson’s', icon: <HeartPulse className="h-6 w-6 text-pink-600" />, desc: 'Long-term management for degenerative joint and motor conditions.' },
        { name: 'Cardiac Rehab', icon: <HeartPulse className="h-6 w-6 text-red-500" />, desc: 'Supervised programs to improve heart health after surgery.' },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white pt-20">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-purple-50/50 to-white py-24 md:py-32 overflow-hidden border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-100/50 text-purple-700 text-sm font-black mb-10 border border-purple-200 shadow-sm uppercase tracking-widest text-[10px]">
             <Shield className="h-4 w-4 mr-2" />
             The Resilience PhysioHub & Rehab Care
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-gray-900 tracking-tighter mb-10 leading-[0.8] uppercase italic">
            Services <span className="text-gradient-brand">Provided</span>.
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 font-bold uppercase tracking-tight opacity-70 italic border-l-8 border-purple-600 pl-10">
            Advanced therapeutic modalities and specialized rehabilitation programs tailored for your specific medical needs.
          </p>
        </div>
      </section>

      {/* Services Grid with Background Images */}
      {categories.map((cat, idx) => (
        <section key={idx} className="relative py-40 overflow-hidden border-b border-gray-50 group/section">
          {/* Parallax Background Image */}
          <div className="absolute inset-0 z-0">
             <img 
               src={cat.image} 
               alt={cat.title} 
               className="w-full h-full object-cover opacity-10 group-hover/section:scale-105 transition-transform duration-[3000ms] ease-out"
             />
             <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-24 border-b-4 border-purple-100 pb-12">
               <div className="mb-8 md:mb-0 max-w-2xl text-center md:text-left">
                  <h2 className="text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter italic leading-none mb-6">
                    {cat.title}
                  </h2>
                  <p className="text-gray-500 font-black text-lg uppercase tracking-tight opacity-70 italic pr-8">
                    {cat.description}
                  </p>
               </div>
               <div className="h-20 w-4 gradient-brand rounded-full hidden md:block shadow-2xl"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {cat.services.map((service, sIdx) => (
                <div key={sIdx} className="bg-white/90 backdrop-blur-xl rounded-[3.5rem] p-12 border border-white hover:border-purple-200 shadow-xl hover:shadow-[0_64px_128px_-32px_rgba(0,0,0,0.15)] transition-all duration-700 group relative overflow-hidden flex flex-col h-full transform hover:-translate-y-4">
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 bg-purple-50 opacity-0 group-hover:opacity-100 rounded-full blur-3xl transition-opacity duration-700"></div>
                  
                  <div className="bg-gray-50 p-6 rounded-[2rem] w-max mb-10 group-hover:gradient-brand group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-sm group-hover:shadow-xl border border-gray-100 group-hover:border-purple-200">
                    <div className="group-hover:text-white transition-colors duration-500">
                      {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-black text-gray-900 mb-6 group-hover:text-purple-600 transition-all uppercase tracking-tighter leading-tight italic">
                    {service.name}
                  </h3>
                  
                  <p className="text-gray-500 font-black text-sm leading-relaxed mb-12 flex-1 uppercase tracking-tight opacity-70 italic">
                    {service.desc}
                  </p>
                  
                  <Link to="/doctors" className="inline-flex items-center text-purple-600 font-black text-[10px] uppercase tracking-[0.3em] group-hover:gap-4 transition-all border-b-2 border-purple-100 group-hover:border-purple-300 pb-2 w-max">
                    Book Specialist <ArrowRight className="ml-3 h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Unified CTA */}
      <section className="mx-4 sm:mx-12 lg:mx-20 my-32 relative group">
          <div className="max-w-7xl mx-auto gradient-brand rounded-[5rem] p-16 md:p-32 relative overflow-hidden shadow-2xl flex flex-col items-center text-center text-white">
             {/* Dynamic background element for CTA */}
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-[120px] -mr-96 -mt-96 group-hover:opacity-20 transition-opacity"></div>
             
             <div className="relative z-10 max-w-3xl">
                <h3 className="text-5xl md:text-8xl font-black mb-12 uppercase tracking-tighter italic leading-[0.9]">Start your <br/> <span className="text-white">Professional</span> Recovery.</h3>
                <p className="text-white/80 font-black uppercase tracking-[0.3em] text-[10px] italic mb-16 px-10 border-x border-white/20">Coordinate with certified medical specialists from The Resilience PhysioHub & Rehab Care clinical team.</p>
                
                <Link
                  to="/signup"
                  className="bg-white text-purple-700 px-20 py-8 rounded-[3rem] font-black text-xs shadow-2xl hover:scale-110 transition-transform flex items-center justify-center uppercase tracking-[0.4em] mx-auto w-max"
                >
                  <ShieldCheck className="mr-3 h-6 w-6" />
                  Request Booking
                </Link>
             </div>
          </div>
      </section>

    </div>
  );
};

export default Services;
