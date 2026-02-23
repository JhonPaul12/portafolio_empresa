import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-commerce Fashion',
    category: 'Landing Pages',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  // {
  //   id: 2,
  //   title: 'Sistema de Reservas',
  //   category: 'Web Apps',
  //   image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
  // {
  //   id: 3,
  //   title: 'App de Inventario',
  //   category: 'Desktop Apps',
  //   image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
  // {
  //   id: 4,
  //   title: 'Sitio Corporativo',
  //   category: 'Landing Pages',
  //   image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
  // {
  //   id: 5,
  //   title: 'Plataforma Fitness',
  //   category: 'Web Apps',
  //   image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
  // {
  //   id: 6,
  //   title: 'Sistema POS',
  //   category: 'Desktop Apps',
  //   image: 'https://images.unsplash.com/photo-1556740758-90de2929e05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
];

const Portfolio = () => {
  const [filter, setFilter] = useState('Todos');
  const categories = ['Todos', 'Landing Pages', 'Web Apps', 'Desktop Apps'];

  const filteredProjects = filter === 'Todos'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Proyectos Destacados</h2>
            <p className="text-lg text-gray-600 max-w-xl">
              Algunos de nuestros trabajos recientes que demuestran nuestra experiencia y calidad
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-400'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-2xl aspect-video bg-gray-100 border border-gray-200">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <span className="text-primary text-sm font-semibold mb-2 block">{project.category}</span>
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
