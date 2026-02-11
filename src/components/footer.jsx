import React from 'react';
import { Rocket, Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Socials Centered */}
          <div className="col-span-1 md:col-span-2 lg:col-span-4 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 text-white mb-4">
              <Rocket className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Tu Startup Digital</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              Transformamos ideas digitales en soluciones reales que impulsan tu negocio.
            </p>
            <div className="flex space-x-6">
                <a href="#" className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                    <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                    <Github className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                    <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary/20 hover:scale-110 transition-all">
                    <Instagram className="h-5 w-5" />
                </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col items-center text-xs text-gray-500">
          <p>© {currentYear} Tu Startup Digital. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;