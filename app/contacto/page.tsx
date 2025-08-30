
'use client';

import type { Metadata } from "next";
import Link from 'next/link';
import { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    direccion: '',
    tipoServicio: '',
    descripcion: '',
    urgente: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value.toString());
      });

      const response = await fetch('https://readdy.ai/api/form-submit', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitMessage('¡Gracias por su consulta! Le contactaremos en menos de 24 horas para ofrecerle un presupuesto personalizado.');
        setFormData({
          nombre: '',
          telefono: '',
          email: '',
          direccion: '',
          tipoServicio: '',
          descripcion: '',
          urgente: false
        });
      } else {
        setSubmitMessage('Error al enviar el formulario. Por favor, inténtelo de nuevo o llámenos directamente.');
      }
    } catch (error) {
      setSubmitMessage('Error al enviar el formulario. Por favor, inténtelo de nuevo o llámenos directamente.');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-blue-600" style={{fontFamily: "Inter, sans-serif"}}>
                VACIADOR
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 cursor-pointer">
                Inicio
              </Link>
              <Link href="/empresa" className="text-gray-700 hover:text-blue-600 cursor-pointer">
                Empresa
              </Link>
              <Link href="/servicios" className="text-gray-700 hover:text-blue-600 cursor-pointer">
                Servicios
              </Link>
              <Link href="/faq" className="text-gray-700 hover:text-blue-600 cursor-pointer">
                FAQ
              </Link>
              <Link href="/contacto" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Contacto
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Contacte con VACIADOR Barcelona
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Solicite su presupuesto gratuito para vaciado de pisos, limpieza post vaciado o tratamiento de síndrome 
            de Diógenes en Barcelona. Nuestro equipo profesional le atenderá con la máxima rapidez y le ofrecerá 
            la solución más adecuada para su situación específica. Con más de 15 años de experiencia, garantizamos 
            un servicio de calidad, respeto y total satisfacción en cada proyecto que realizamos.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Solicitar presupuesto gratuito
              </h2>
              <p className="text-gray-600 mb-8">
                Complete este formulario y le contactaremos en menos de 24 horas para ofrecerle un presupuesto 
                personalizado sin compromiso. Todos los campos son obligatorios para poder atenderle correctamente.
              </p>
              
              <form id="contacto-vaciador" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="Su nombre y apellidos"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Teléfono de Contacto *
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      placeholder="666 123 456"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email de Contacto *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="su.email@ejemplo.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Dirección del Inmueble *
                  </label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="Calle, número, distrito, Barcelona"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de Servicio Requerido *
                  </label>
                  <select
                    name="tipoServicio"
                    value={formData.tipoServicio}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
                  >
                    <option value="">Seleccione un servicio</option>
                    <option value="vaciado-basico">Vaciado de Piso Básico</option>
                    <option value="vaciado-limpieza">Vaciado + Limpieza Post Vaciado</option>
                    <option value="sindrome-diogenes">Síndrome de Diógenes</option>
                    <option value="limpieza-profunda">Solo Limpieza Profunda</option>
                    <option value="pintura-renovacion">Pintura y Renovación</option>
                    <option value="servicio-completo">Servicio Completo (Todo Incluido)</option>
                    <option value="consulta-general">Consulta General</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descripción Detallada de su Necesidad *
                  </label>
                  <textarea
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleInputChange}
                    required
                    maxLength={500}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    placeholder="Describa su situación: tipo de inmueble, volumen aproximado de enseres, fechas deseadas, circunstancias especiales, accesibilidad del inmueble, etc. (máximo 500 caracteres)"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.descripcion.length}/500 caracteres
                  </p>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="urgente"
                    checked={formData.urgente}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700">
                    Es un caso urgente (menos de 1 semana)
                  </label>
                </div>
                
                {submitMessage && (
                  <div className={`p-4 rounded-lg ${submitMessage.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                    {submitMessage}
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={isSubmitting || formData.descripcion.length > 500}
                  className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Solicitud de Presupuesto'}
                </button>
              </form>
            </div>
            
            {/* Contact Information */}
            <div>
              <div className="bg-blue-600 text-white rounded-lg p-8 mb-8">
                <h2 className="text-3xl font-bold mb-6">Información de contacto</h2>
                <p className="text-lg mb-8">
                  Confíe en VACIADOR para resolver sus necesidades de vaciado en Barcelona. 
                  Estamos aquí para ayudarle con la máxima profesionalidad y respeto.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-phone-line text-white"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Teléfono de Contacto</h3>
                      <p className="text-blue-100">690 22 09 44</p>
                      <p className="text-sm text-blue-200">Atención: Lunes a Sábado 8:00-20:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-mail-line text-white"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email Profesional</h3>
                      <p className="text-blue-100">info@vaciadodepisos.nom.es</p>
                      <p className="text-sm text-blue-200">Respuesta en menos de 24 horas</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-map-pin-line text-white"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Área de Servicio</h3>
                      <p className="text-blue-100">Barcelona Ciudad y Provincia</p>
                      <p className="text-sm text-blue-200">Desplazamiento gratuito para presupuestos</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-time-line text-white"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Disponibilidad</h3>
                      <p className="text-blue-100">Servicio de Lunes a Sábado</p>
                      <p className="text-sm text-blue-200">Urgencias: Disponibilidad especial</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Trust Elements */}
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">¿Por qué confiar en nosotros?</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Más de 15 Años de Experiencia</h4>
                      <p className="text-gray-600 text-sm">Especialistas en vaciado de pisos en Barcelona desde 2008</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Totalmente Asegurados</h4>
                      <p className="text-gray-600 text-sm">Póliza RC hasta 300.000€ y seguro de mercancías</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Presupuesto Gratuito</h4>
                      <p className="text-gray-600 text-sm">Evaluación sin coste y sin compromiso en Barcelona</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <i className="ri-check-line text-green-600 text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Gestión Sostenible</h4>
                      <p className="text-gray-600 text-sm">Reciclaje responsable y donaciones benéficas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Map */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Zonas de servicio en Barcelona
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Prestamos servicios de vaciado de pisos y limpieza en toda Barcelona y provincia. 
              Consulte disponibilidad para su zona específica.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <div className="aspect-video w-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d95777.91434934815!2d2.0784287!3d41.3828939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a49816718e30e5%3A0x44b0fb3d4f47660a!2sBarcelona!5e0!3m2!1sen!2ses!4v1703123456789!5m2!1sen!2ses"
                width="100%"
                height="100%"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 shadow text-center">
              <h3 className="font-bold text-gray-900 mb-2">Barcelona Ciudad</h3>
              <p className="text-gray-600 text-sm mb-3">Todos los distritos y barrios</p>
              <div className="text-green-600 font-semibold">✓ Disponible</div>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow text-center">
              <h3 className="font-bold text-gray-900 mb-2">Área Metropolitana</h3>
              <p className="text-gray-600 text-sm mb-3">L\'Hospitalet, Badalona, Sabadell</p>
              <div className="text-green-600 font-semibold">✓ Disponible</div>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow text-center">
              <h3 className="font-bold text-gray-900 mb-2">Zona Norte</h3>
              <p className="text-gray-600 text-sm mb-3">Granollers, Mataró, Terrassa</p>
              <div className="text-green-600 font-semibold">✓ Disponible</div>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow text-center">
              <h3 className="font-bold text-gray-900 mb-2">Zona Sur</h3>
              <p className="text-gray-600 text-sm mb-3">Vilafranca, Sitges, Vilanova</p>
              <div className="text-green-600 font-semibold">✓ Disponible</div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-alarm-warning-line text-3xl text-red-600"></i>
            </div>
            <h2 className="text-3xl font-bold text-red-900 mb-4">
              ¿Necesita servicio urgente?
            </h2>
            <p className="text-lg text-red-700 mb-6">
              Para casos urgentes de vaciado (desahucios, herencias con plazos ajustados, síndrome de Diógenes con riesgo sanitario), 
              contacte directamente por teléfono para atención inmediata.
            </p>
            <a href="tel:+34666123456" className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 cursor-pointer whitespace-nowrap inline-block">
              Llamada Urgente: 690 22 09 44
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: "Inter, sans-serif"}}>
                VACIADOR
              </h3>
              <p className="text-gray-400 mb-4">
                Especialistas en vaciado de pisos y locales en Barcelona. 
                Servicio profesional desde 2008.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Vaciado de Pisos</Link></li>
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Limpieza Post Vaciado</Link></li>
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Síndrome de Diógenes</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/empresa" className="hover:text-white cursor-pointer">Sobre Nosotros</Link></li>
                <li><Link href="/faq" className="hover:text-white cursor-pointer">FAQ</Link></li>
                <li><Link href="/contacto" className="hover:text-white cursor-pointer">Contacto</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <p>📞 690 22 09 44</p>
                <p>✉️ info@vaciadodepisos.nom.es</p>
                <p>📍 Barcelona y Provincia</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
