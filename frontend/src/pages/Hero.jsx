import React from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate()
  return (
    // Background color set to match the subtle tone of a modern navbar
    <section className="relative w-full bg-slate-50/50 pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      
      {/* Decorative background blur to add depth */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-72 h-72 bg-blue-50/50 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        
        {/* Small Badge above heading */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold mb-6 animate-fade-in">
          <Sparkles className="w-3 h-3" />
          <span>New opportunities added today</span>
        </div>

        {/* Main Heading: Matches background indigo theme */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
          HIRE THE BEST <br />
          <span className="text-indigo-600 drop-shadow-sm">TECH TALENT</span> 
        </h1>

        {/* Subtitle: Soft contrast */}
        <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
          The most minimal way to find your next career move. No noise, just high-quality job listings from verified companies.
        </p>

        {/* Action: Rectangular "Explore" button */}
        <div className="flex justify-center">
          <button onClick={() => navigate('/jobs')} className="group relative flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95">
            EXPLORE ALL JOBS
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Social Proof / Stats (Optional but adds trust) */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-sm font-medium text-slate-500 italic">Trusted by 500+ startups</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;