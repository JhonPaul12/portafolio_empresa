import React, { useState } from 'react';
import { Rocket, Menu, X } from 'lucide-react';

const DigitalLogo = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Barra Inferior (Azul Oscuro) */}
    <path d="M20 80 L55 65 L55 80 L20 95 Z" fill="#1e293b" />

    {/* Barra Media (Gris Azulado) */}
    <path d="M20 60 L75 35 L75 50 L20 75 Z" fill="#94a3b8" />

    {/* Barra Superior (Azul Oscuro - Corta) */}
    <path d="M20 40 L65 20 L65 35 L20 55 Z" fill="#1e293b" />

    {/* Cuadrado Dorado (Acento) */}
    <path d="M70 18 L85 11 L85 26 L70 33 Z" fill="#d97706" />
  </svg>
);
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <DigitalLogo className="h-10 w-10" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">Digital Corp</span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#services" className="text-gray-600 hover:text-primary hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors">Servicios</a>
              <a href="#benefits" className="text-gray-600 hover:text-primary hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors">Beneficios</a>
              <a href="#portfolio" className="text-gray-600 hover:text-primary hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors">Portfolio</a>
              <a href="#contact" className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-primary/25">
                Solicitar Presupuesto
              </a>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#services" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Servicios</a>
            <a href="#benefits" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Beneficios</a>
            <a href="#portfolio" className="text-gray-600 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">Portfolio</a>
            <a href="#contact" className="bg-primary text-white block px-3 py-2 rounded-md text-base font-medium mt-4 text-center">
              Solicitar Presupuesto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;