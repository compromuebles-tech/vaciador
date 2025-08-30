
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "¿Cuánto cuesta vaciar un piso en Barcelona?",
      answer: "El precio del vaciado de pisos en Barcelona depende de varios factores: volumen de enseres, accesibilidad del inmueble, servicios adicionales requeridos y ubicación específica. Nuestros precios parten desde 300 € para vaciados básicos. Ofrecemos presupuestos gratuitos y personalizados tras una visita de evaluación. Incluimos la gestión responsable de residuos y certificados oficiales. Los precios son transparentes, sin costes ocultos ni sorpresas. Para casos especiales como síndrome de Diógenes, realizamos evaluaciones específicas. El presupuesto incluye mano de obra, transporte, gestión de residuos y seguros."
    },
    {
      question: "¿Qué incluye el servicio de limpieza post vaciado?",
      answer: "Nuestro servicio de limpieza post vaciado es integral y profesional. Incluye limpieza profunda de todas las superficies: suelos, paredes, techos, ventanas, puertas y marcos. Realizamos desinfección completa para eliminar bacterias, virus y malos olores. Limpiamos interior de armarios, cajones y espacios de almacenamiento. Incluye limpieza de electrodomésticos que permanezcan en el inmueble. Utilizamos productos profesionales específicos para cada tipo de superficie. El servicio deja el espacio listo para venta, alquiler o nueva ocupación. Proporcionamos certificado de limpieza y desinfección cuando se requiere."
    },
    {
      question: "¿Cómo trabajáis los casos de síndrome de Diógenes?",
      answer: "Nuestro abordaje del síndrome de Diógenes es especializado y sensible. Contamos con personal formado en psicología básica y técnicas de intervención respetuosa. Realizamos evaluación previa con la familia y profesionales de salud mental involucrados. El proceso es gradual, respetando los ritmos emocionales de la persona afectada. Localizamos y rescatamos documentos importantes y objetos de valor personal. Aplicamos protocolo específico de desinfección profunda contra gérmenes e insectos. Ofrecemos apoyo continuo a familiares durante todo el proceso. Trabajamos con discreción absoluta y respeto por la dignidad de todas las personas involucradas."
    },
    {
      question: "¿En qué zonas de Barcelona ofrecéis servicios?",
      answer: "Ofrecemos servicios de vaciado en toda Barcelona ciudad y provincia. Cubrimos todos los distritos de Barcelona capital: Ciutat Vella, Eixample, Sants-Montjuïc, Les Corts, Sarrià-Sant Gervasi, Gràcia, Horta-Guinardó, Nou Barris, Sant Andreu y Sant Martí. También atendemos el área metropolitana: L'Hospitalet de Llobregat, Badalona, Sabadell, Terrassa, Mataró y Granollers. Prestamos servicios en la zona norte: Cerdanyola, Ripollet, Barberà del Vallès. Y zona sur: Vilafranca del Penedès, Sitges, Vilanova i la Geltrú. El desplazamiento para presupuestos es gratuito en toda el área metropolitana de Barcelona."
    },
    {
      question: "¿Cuánto tiempo tardáis en vaciar un piso?",
      answer: "El tiempo de vaciado depende del volumen de enseres y la complejidad del trabajo. Un piso estándar de 70-80m² se vacía normalmente en 1-2 días laborables. Pisos con mayor volumen o dificultades de acceso pueden requerir 3-4 días. Para casos de síndrome de Diógenes, el proceso es más gradual y puede extenderse varios días o semanas según la situación. Ofrecemos cronograma detallado tras la evaluación inicial. Trabajamos de lunes a sábado para adaptarnos a las necesidades del cliente. En casos urgentes, podemos acelerar el proceso con equipos adicionales. Siempre cumplimos los plazos acordados y mantenemos comunicación constante sobre el progreso."
    },
    {
      question: "¿Qué pasa con los objetos de valor que encontráis?",
      answer: "Manejamos los objetos de valor con máxima responsabilidad y transparencia. Realizamos clasificación previa identificando documentos importantes, joyas, dinero en efectivo y objetos de valor sentimental o económico. Todos los hallazgos se documentan y se entregan inmediatamente al cliente o familia. Localizamos y rescatamos documentos legales, escrituras, pólizas de seguro y otros papeles importantes. Los objetos de valor se guardan en lugar seguro hasta su entrega oficial. Proporcionamos inventario detallado de todos los objetos recuperados. En casos de herencias, coordinamos con albaceas y herederos. Nuestra póliza de seguros cubre cualquier eventualidad durante el proceso de manipulación y transporte."
    },
    {
      question: "¿Ofrecéis servicios urgentes o de emergencia?",
      answer: "Sí, ofrecemos servicios urgentes para situaciones que requieren intervención rápida. Atendemos emergencias en casos de desahucio con plazos judiciales ajustados. Prestamos servicio urgente para herencias con venda inmobiliaria programada. Intervenimos rápidamente en casos de síndrome de Diógenes con riesgo sanitario. Para servicios urgentes, desplazamos equipos adicionales si es necesario. El recargo por urgencia se calcula según la disponibilidad y recursos requeridos. Mantenemos disponibilidad de contacto los 7 días de la semana. En emergencias reales, podemos comenzar el trabajo al día siguiente del contacto inicial. Priorizamos siempre la seguridad y calidad del servicio, incluso en situaciones urgentes."
    }
  ];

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
              <Link href="/faq" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                FAQ
              </Link>
              <Link href="/contacto" className="text-gray-700 hover:text-blue-600 cursor-pointer">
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
            Preguntas frecuentes sobre vaciado de pisos
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Resolvemos las dudas más habituales sobre nuestros servicios de vaciado de pisos en Barcelona. 
            Si necesita información adicional sobre limpieza post vaciado, síndrome de Diógenes o cualquier 
            otro aspecto de nuestros servicios profesionales, encuentre aquí respuestas detalladas basadas 
            en nuestra experiencia de más de 15 años atendiendo familias en Barcelona y provincia.
          </p>
          <Link href="/contacto" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 cursor-pointer whitespace-nowrap">
            Consulta Personalizada
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <button
                  className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-50 cursor-pointer"
                  onClick={() => toggleItem(index)}
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className={`ri-${openItems.includes(index) ? 'subtract' : 'add'}-line text-xl text-blue-600`}></i>
                  </div>
                </button>
                
                {openItems.includes(index) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Información adicional sobre nuestros servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Datos importantes que debe conocer antes de contratar servicios de vaciado en Barcelona
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Seguros y Garantías</h3>
              <p className="text-gray-600 mb-4">
                Trabajamos con póliza de responsabilidad civil de 300.000€ y seguro de mercancías durante transporte. 
                Todos nuestros servicios incluyen garantía de satisfacción total.
              </p>
              <p className="text-gray-600">
                Estamos registrados como gestores autorizados de residuos por la Generalitat de Catalunya, 
                garantizando el cumplimiento de toda la normativa ambiental vigente en Barcelona.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-time-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Horarios y Disponibilidad</h3>
              <p className="text-gray-600 mb-4">
                Prestamos servicios de lunes a sábado de 8:00 a 20:00 horas. Para casos urgentes, 
                ampliamos horarios según necesidades específicas del cliente.
              </p>
              <p className="text-gray-600">
                Los presupuestos se realizan previa cita, con desplazamiento gratuito en Barcelona 
                y área metropolitana. Respuesta a consultas en menos de 24 horas laborables.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-recycle-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Gestión Sostenible</h3>
              <p className="text-gray-600 mb-4">
                Más del 70% de los enseres gestionados se reciclan o donan a organizaciones benéficas. 
                Colaboramos con Cáritas, Cruz Roja y fundaciones locales de Barcelona.
              </p>
              <p className="text-gray-600">
                Proporcionamos certificados de gestión sostenible y documentación de donaciones realizadas 
                para aquellos clientes que lo soliciten por motivos fiscales o personales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-600 rounded-lg p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-6">
              ¿No encuentra la respuesta que busca?
            </h2>
            <p className="text-xl mb-8">
              Nuestro equipo estará encantado de resolver cualquier duda específica sobre vaciado de pisos, 
              limpieza post vaciado o síndrome de Diógenes en Barcelona. Contacte con nosotros sin compromiso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto" className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 cursor-pointer whitespace-nowrap">
                Contactar por Email
              </Link>
              <a href="tel:+34666123456" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 cursor-pointer whitespace-nowrap">
                Llamar: 690 22 09 44
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Servicios relacionados
            </h2>
            <p className="text-xl text-gray-600">
              Además del vaciado de pisos, ofrecemos servicios complementarios en Barcelona
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/servicios" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-brush-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Limpieza Profunda</h3>
              <p className="text-gray-600">
                Limpieza post vaciado completa que deja el espacio impecable para venta o alquiler en Barcelona.
              </p>
            </Link>
            
            <Link href="/servicios" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-heart-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Síndrome de Diógenes</h3>
              <p className="text-gray-600">
                Intervención especializada y sensible para casos de acumulación compulsiva con apoyo psicológico.
              </p>
            </Link>
            
            <Link href="/servicios" className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-brush-4-line text-3xl text-orange-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pintura Profesional</h3>
              <p className="text-gray-600">
                Servicio de pintura que revaloriza su propiedad y la deja lista para el mercado inmobiliario.
              </p>
            </Link>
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
                <p>  690 22 09 44</p>
                <p> info@vaciadodepisos.nom.es</p>
                <p> Barcelona y Provincia</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
