import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const maxLength = 500;
  const [loading, setLoading] = useState(false);


  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [status, setStatus] = useState(null); // { type: 'error' | 'success', text: '' }

  const handleSubmit = (e) => {
    e.preventDefault();

    const TODAY = new Date().toISOString().split('T')[0];
    const storageKey = 'contact_attempts';
    const storedData = JSON.parse(localStorage.getItem(storageKey) || '{}');

    if (storedData.date !== TODAY) {
      storedData.date = TODAY;
      storedData.count = 0;
    }

    if (storedData.count >= 3) {
      setStatus({
        type: 'error',
        text: '⚠️ Has excedido el límite de 3 mensajes diarios. Por favor contáctanos directamente por WhatsApp.'
      });
      return;
    }
    setLoading(true);
    setStatus(null);


    const { name, email, phone, service, message } = formState;

    const fullMessage = `
        Nombre: ${name}
        Email: ${email}
        Teléfono: ${phone}
        Servicio: ${service}

        Mensaje:
        ${message}
        `;

    const encodedMessage = encodeURIComponent(fullMessage);

    window.open(`https://wa.me/59162747536?text=${encodedMessage}`, '_blank');


    storedData.count += 1;
    localStorage.setItem(storageKey, JSON.stringify(storedData));

    setTimeout(() => {
      setLoading(false);
      setStatus({
        type: 'success',
        text: '¡Listo! Se han abierto WhatsApp y tu correo para completar el envío.'
      });
      setFormState({ name: '', email: '', phone: '', service: '', message: '' });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });

  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-gray-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              ¿Listo para Llevar tu Proyecto al Siguiente Nivel?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Completa el formulario y recibe un presupuesto personalizado en menos de 24 horas
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-gray-600">
                <div className="w-12 h-12 bg-gray-50 border border-gray-200 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p>infraestructura.digital.corp@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-600">
                <div className="w-12 h-12 bg-gray-50 border border-gray-200 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                  <p>+591 78292585  </p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-200 p-8 rounded-2xl backdrop-blur-sm">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo *</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Tu nombre"
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                  onChange={handleChange}
                  value={formState.name}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="infraestructura.digital.corp@gmail.com"
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                    onChange={handleChange}
                    value={formState.email}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+34 600 000 000"
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                    onChange={handleChange}
                    value={formState.phone}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Servicio de Interés *</label>
                <select
                  name="service"
                  required
                  value={formState.service}
                  onChange={handleChange}

                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                >
                  <option value="" disabled>
                    Selecciona un servicio
                  </option>
                  <option value="Landing Page">Landing Page</option>
                  <option value="Web con Backend">Web con Backend</option>
                  <option value="App de Escritorio">App de Escritorio</option>
                  <option value="Otro">Otro</option>
                </select>

              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cuéntanos sobre tu proyecto *</label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Describe tu proyecto, objetivos y cualquier detalle relevante..."
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all resize-none"
                  onChange={handleChange}
                  maxLength={maxLength}
                  value={formState.message}
                ></textarea>
                <p className="text-right text-xs text-gray-500 mt-1">
                  {formState.message.length}/{maxLength} caracteres
                </p>
              </div>

              {status && (
                <div className={`p-4 rounded-lg text-sm font-medium animate-fade-in ${status.type === 'error'
                  ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                  : 'bg-green-500/10 border border-green-500/20 text-green-400'
                  }`}>
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-primary text-white font-bold py-4 rounded-xl 
                transition-all flex items-center justify-center gap-2 
                ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary-dark active:scale-95'}`}
              >
                {loading ? 'Enviando...' : 'Solicitar Presupuesto'}
                {!loading && <Send className="h-4 w-4" />}
              </button>

            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;