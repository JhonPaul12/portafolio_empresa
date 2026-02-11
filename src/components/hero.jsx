import React from 'react';
import { ArrowRight, CheckCircle, Zap } from 'lucide-react';
import heroBg from '../assets/fondo2.jpg';

const Hero = () => {
  return (
    <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-secondary/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
              Transformamos tus <span className="text-gradient">Ideas Digitales</span> en Realidad
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Creamos landing pages, sitios web completos y aplicaciones de escritorio que impulsan tu negocio al siguiente nivel 
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/25 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                Solicitar presupuesto <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 bg-surface hover:bg-surface-hover border border-white/10 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center">
                Ver Portfolio
              </a>
            </div>

          </div>

          {/* Hero Visual - Generated Image */}
          <div className="relative group perspective-1000">
             <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
             <img 
               src={heroBg} 
               alt="Digital Dashboard Interface" 
               className="relative w-full rounded-2xl shadow-2xl border border-white/10 transform transition-transform duration-500 hover:scale-[1.02] hover:rotate-1"
             />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;