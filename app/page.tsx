
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const acceptCookies = () => {
    setShowCookieBanner(false);
    localStorage.setItem('cookiesAccepted', 'true');
  };

  const rejectCookies = () => {
    setShowCookieBanner(false);
    localStorage.setItem('cookiesAccepted', 'false');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Vaciado de Pisos Barcelona | VACIADOR - Presupuesto Gratuito",
            "description": "Especialistas en vaciado de pisos Barcelona desde 2008. Limpieza post vaciado, síndrome de Diógenes. Presupuesto gratuito. Servicio profesional asegurado.",
            "url": "https://vaciador.barcelona",
            "isPartOf": {
              "@type": "WebSite",
              "name": "VACIADOR",
              "url": "https://vaciador.barcelona"
            },
            "about": {
              "@type": "LocalBusiness",
              "name": "VACIADOR",
              "description": "Especialistas en vaciado de pisos Barcelona desde 2008"
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Inicio",
                  "item": "https://vaciador.barcelona"
                }
              ]
            }
          })
        }}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600" style={{fontFamily: "Inter, sans-serif"}}>
                VACIADOR
              </h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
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
              <Link href="/contacto" className="text-gray-700 hover:text-blue-600 cursor-pointer">
                Contacto
              </Link>
            </div>
            <div className="md:hidden">
              <button 
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                <i className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                <Link 
                  href="/" 
                  className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Inicio
                </Link>
                <Link 
                  href="/empresa" 
                  className="text-gray-700 hover:text-blue-600 cursor-pointer px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Empresa
                </Link>
                <Link 
                  href="/servicios" 
                  className="text-gray-700 hover:text-blue-600 cursor-pointer px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Servicios
                </Link>
                <Link 
                  href="/faq" 
                  className="text-gray-700 hover:text-blue-600 cursor-pointer px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link 
                  href="/contacto" 
                  className="text-gray-700 hover:text-blue-600 cursor-pointer px-2 py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contacto
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20team%20working%20in%20empty%20modern%20Spanish%20apartment%20with%20moving%20boxes%20and%20cleaning%20equipment%2C%20natural%20lighting%20through%20large%20windows%2C%20minimalist%20clean%20aesthetic%2C%20professional%20workers%20in%20uniform%20organizing%20belongings%20in%20bright%20spacious%20room&width=1920&height=1080&seq=hero-vaciador&orientation=landscape')`
        }}
      >
        <div className="text-center text-white max-w-4xl px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Vaciado de pisos y locales en Barcelona
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            Servicio profesional especializado en vaciado de viviendas, limpieza post vaciado y síndrome de Diógenes. 
            Más de 15 años transformando espacios en Barcelona y provincia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 cursor-pointer whitespace-nowrap">
              Solicitar presupuesto gratuito
            </Link>
            <Link href="/servicios" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 cursor-pointer whitespace-nowrap">
              Ver Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Servicios especializados en Barcelona
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos soluciones integrales para el vaciado de pisos y locales, adaptándonos a las necesidades específicas de cada cliente en Barcelona y toda la provincia.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-delete-bin-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vaciado de Pisos</h3>
              <p className="text-gray-600 mb-6">
                Vaciado completo de viviendas con clasificación, reciclaje y gestión responsable de enseres. 
                Servicio rápido y eficiente para herencias, mudanzas o renovaciones.
              </p>
              <Link href="/servicios" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Más información →
              </Link>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-brush-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Limpieza Post Vaciado</h3>
              <p className="text-gray-600 mb-6">
                Limpieza profunda tras el vaciado, incluyendo desinfección y preparación del espacio. 
                Dejamos su propiedad lista para venta, alquiler o nueva ocupación.
              </p>
              <Link href="/servicios" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Más información →
              </Link>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-heart-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Síndrome de Diógenes</h3>
              <p className="text-gray-600 mb-6">
                Tratamiento especializado y sensible para casos de acumulación compulsiva. 
                Equipo profesional con experiencia en situaciones delicadas y familiares.
              </p>
              <Link href="/servicios" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Más información →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                ¿Por qué elegir VACIADOR?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Somos líderes en vaciado de pisos en Barcelona con más de 15 años de experiencia. 
                Nuestro compromiso es ofrecer un servicio profesional, rápido y respetuoso con el medio ambiente.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-blue-600"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Experiencia Comprobada</h3>
                    <p className="text-gray-600">Más de 2.500 vaciados realizados en Barcelona y provincia con total satisfacción del cliente.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-shield-check-line text-green-600"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Totalmente Asegurados</h3>
                    <p className="text-gray-600">Póliza de responsabilidad civil y seguro de mercancías para total tranquilidad.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-recycle-line text-purple-600"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestión Sostenible</h3>
                    <p className="text-gray-600">Reciclaje responsable y donación de enseres en buen estado a organizaciones benéficas.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20cleaning%20team%20in%20protective%20gear%20working%20in%20empty%20apartment%20in%20Barcelona%2C%20organized%20cleaning%20supplies%20and%20equipment%2C%20bright%20natural%20lighting%2C%20modern%20minimalist%20Spanish%20interior%2C%20team%20wearing%20matching%20uniforms%20with%20cleaning%20tools&width=600&height=800&seq=team-work&orientation=portrait"
                alt="Equipo profesional VACIADOR"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Zonas de servicio en Barcelona
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Ofrecemos nuestros servicios de vaciado de pisos y limpieza en toda Barcelona y provincia. 
            Desplazamiento gratuito para presupuestos en el área metropolitana.
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Barcelona Ciudad</h3>
              <p className="text-gray-600 text-sm">Todos los distritos</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Área Metropolitana</h3>
              <p className="text-gray-600 text-sm">L'Hospitalet, Badalona, Sabadell</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Zona Norte</h3>
              <p className="text-gray-600 text-sm">Granollers, Mataró, Terrassa</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h3 className="font-semibold text-gray-900 mb-2">Zona Sur</h3>
              <p className="text-gray-600 text-sm">Vilafranca, Sitges, Vilanova</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-xl text-gray-600">
              La satisfacción de nuestros clientes es nuestra mejor carta de presentación
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Servicio excepcional. Vaciaron el piso de mi madre fallecida con mucho respeto y profesionalidad. 
                El precio fue muy justo y cumplieron con todos los plazos acordados."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">María Carmen R.</h4>
                  <p className="text-gray-500 text-sm">Barcelona, Eixample</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Increíble trabajo con el síndrome de Diógenes de mi hermano. El equipo fue muy sensible 
                y profesional. Transformaron completamente el apartamento."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Josep M.</h4>
                  <p className="text-gray-500 text-sm">Sabadell</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-600 mb-6">
                "Necesitaba vaciar un local comercial urgentemente. Vinieron al día siguiente 
                y en dos días tenía todo listo. Muy recomendables."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Anna S.</h4>
                  <p className="text-gray-500 text-sm">Mataró</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            ¿Necesita vaciar su piso o local?
          </h2>
          <p className="text-xl mb-8">
            Contacte con nosotros para un presupuesto gratuito y sin compromiso. 
            Atención personalizada y servicio profesional garantizado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 cursor-pointer whitespace-nowrap">
              Solicitar Presupuesto
            </Link>
            <a href="tel:+34666123456" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 cursor-pointer whitespace-nowrap">
              Llamar: 690 22 09 44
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
              <div className="flex space-x-4">
                <i className="ri-facebook-fill text-2xl hover:text-blue-400 cursor-pointer"></i>
                <i className="ri-instagram-line text-2xl hover:text-pink-400 cursor-pointer"></i>
                <i className="ri-linkedin-fill text-2xl hover:text-blue-300 cursor-pointer"></i>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Vaciado de Pisos</Link></li>
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Limpieza Post Vaciado</Link></li>
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Síndrome de Diógenes</Link></li>
                <li><Link href="/servicios" className="hover:text-white cursor-pointer">Pintura y Renovación</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/empresa" className="hover:text-white cursor-pointer">Sobre Nosotros</Link></li>
                <li><Link href="/faq" className="hover:text-white cursor-pointer">Preguntas Frecuentes</Link></li>
                <li><Link href="/contacto" className="hover:text-white cursor-pointer">Contacto</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <div className="space-y-2 text-gray-400">
                <p>  690 22 09 44</p>
                <p> info@vaciadodepisos.nom.es</p>
                <p> Barcelona y Provincia</p>
                <p> Lunes a Sábado 8:00-20:00</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 VACIADOR. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 p-4 shadow-lg z-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <i className="ri-information-line text-blue-600"></i>
                </div>
                <div className="text-white">
                  <p className="text-sm">
                    Utilizamos cookies para mejorar su experiencia en nuestro sitio web y analizar el tráfico. 
                    Al continuar navegando, acepta nuestro uso de cookies.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={rejectCookies}
                  className="px-4 py-2 text-sm text-gray-300 hover:text-white border border-gray-600 rounded-lg hover:border-gray-500 transition-colors whitespace-nowrap"
                >
                  Rechazar
                </button>
                <button
                  onClick={acceptCookies}
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  Aceptar Cookies
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}