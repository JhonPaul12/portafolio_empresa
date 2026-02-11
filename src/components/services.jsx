import React from 'react';
import { Layout, Database, Monitor } from 'lucide-react';

const services = [
  {
    title: 'Sitios Web Corporativos',
    description: 'Tu carta de presentación al mundo. Webs rápidas, elegantes y diseñadas para convertir visitantes en clientes.',
    features: ['Diseño responsive y moderno', 'Optimización incluida', 'Hosting configurado', 'Entrega rápida'],
    icon: Layout,
  },
  {
    title: 'Plataformas Digitales',
    description: 'Sistemas web potentes para gestionar tu negocio. Desde paneles de administración hasta tiendas online completas.',
    features: ['Base de datos segura', 'Panel de gestión', 'Automatización de procesos', 'Escalable 100%'],
    icon: Database,
  },
  {
    title: 'Software Empresarial',
    description: 'Programas instalables para tareas específicas de alta performance. La potencia que tu empresa necesita en el escritorio.',
    features: ['Compatible Windows', 'Sin necesidad de internet', 'Máxima velocidad', 'Seguridad avanzada'],
    icon: Monitor,
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-surface/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Soluciones digitales completas adaptadas a las necesidades de tu negocio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-surface border border-white/10 rounded-2xl p-8 hover:border-primary/50 hover:bg-surface-hover transition-all group">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors">
                Más información <span className="ml-1">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;