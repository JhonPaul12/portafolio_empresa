import React from 'react';
import { Rocket, Palette, CheckCircle } from 'lucide-react';

const reasons = [
  {
    number: '01',
    title: 'Deploy Rápido y Eficiente',
    description: 'Entregamos tu proyecto en tiempo récord sin comprometer la calidad. Nuestro proceso optimizado garantiza que tu sitio esté en línea en 48-72 horas.',
    icon: Rocket,
  },
  {
    number: '02',
    title: 'Diseño Profesional y Moderno',
    description: 'Cada proyecto es único y diseñado específicamente para tu marca. Utilizamos las últimas tendencias en diseño web para crear experiencias visuales impactantes.',
    icon: Palette,
  },
  {
    number: '03',
    title: 'Garantía de Calidad Total',
    description: 'Trabajamos hasta que estés 100% satisfecho. Ofrecemos revisiones ilimitadas durante el desarrollo y garantía post-lanzamiento.',
    icon: CheckCircle,
  }
];

const Escogenos = () => {
  return (
    <section id="benefits" className="py-20 bg-background relative overflow-hidden">
      {/* Background gradient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">¿Por Qué Elegirnos?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ventajas que nos hacen diferentes y la mejor opción para tu proyecto digital
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:bg-gray-50 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center justify-center mb-6">
                <div className="w-18 h-18  bg-secondary/10 rounded-full flex items-center justify-center ">
                  <reason.icon className="h-6 w-6 text-secondary" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Escogenos;
