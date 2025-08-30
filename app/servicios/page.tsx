
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Servicios - Vaciado Pisos Barcelona | Limpieza Síndrome Diógenes',
  description: 'Servicios profesionales vaciado pisos Barcelona: limpieza post vaciado, síndrome Diógenes, pintura. Presupuesto gratuito. Más de 15 años experiencia.',
  keywords: 'servicios vaciado pisos Barcelona, limpieza post vaciado Barcelona, síndrome Diógenes Barcelona, pintura vaciado',
  openGraph: {
    title: 'Servicios - Vaciado Pisos Barcelona | Limpieza Síndrome Diógenes',
    description: 'Servicios profesionales vaciado pisos Barcelona: limpieza post vaciado, síndrome Diógenes, pintura. Presupuesto gratuito. Más de 15 años experiencia.',
    type: 'website',
    locale: 'es_ES',
    url: 'https://vaciador.barcelona/servicios',
    siteName: 'VACIADOR',
    images: [
      {
        url: 'https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20in%20Barcelona%2C%20workers%20in%20uniform%20carefully%20organizing%20furniture%20and%20belongings%20in%20bright%20empty%20Spanish%20apartment%2C%20moving%20boxes%20stacked%20neatly%2C%20natural%20lighting%20through%20large%20windows%2C%20clean%20organized%20workspace&width=1200&height=630&seq=servicios-og&orientation=landscape',
        width: 1200,
        height: 630,
        alt: 'VACIADOR Servicios - Vaciado profesional pisos Barcelona',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Servicios - Vaciado Pisos Barcelona | Limpieza Síndrome Diógenes',
    description: 'Servicios profesionales vaciado pisos Barcelona: limpieza post vaciado, síndrome Diógenes, pintura. Presupuesto gratuito.',
    images: ['https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20in%20Barcelona%2C%20workers%20in%20uniform%20carefully%20organizing%20furniture%20and%20belongings%20in%20bright%20empty%20Spanish%20apartment%2C%20moving%20boxes%20stacked%20neatly%2C%20natural%20lighting%20through%20large%20windows%2C%20clean%20organized%20workspace&width=1200&height=630&seq=servicios-og&orientation=landscape'],
  },
  alternates: {
    canonical: 'https://vaciador.barcelona/servicios',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function Servicios() {
  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Servicios - Vaciado Pisos Barcelona | Limpieza Síndrome Diógenes",
            "description": "Servicios profesionales vaciado pisos Barcelona: limpieza post vaciado, síndrome Diógenes, pintura. Presupuesto gratuito. Más de 15 años experiencia.",
            "url": "https://vaciador.barcelona/servicios",
            "isPartOf": {
              "@type": "WebSite",
              "name": "VACIADOR",
              "url": "https://vaciador.barcelona"
            },
            "about": {
              "@type": "Service",
              "name": "Servicios de Vaciado Barcelona",
              "description": "Servicios profesionales de vaciado de pisos, limpieza post vaciado y síndrome de Diógenes en Barcelona",
              "provider": {
                "@type": "LocalBusiness",
                "name": "VACIADOR"
              }
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Inicio",
                  "item": "https://vaciador.barcelona"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Servicios",
                  "item": "https://vaciador.barcelona/servicios"
                }
              ]
            },
            "mainEntity": {
              "@type": "ItemList",
              "itemListElement": [
                {
                  "@type": "Service",
                  "name": "Vaciado de Pisos",
                  "description": "Servicio profesional de vaciado completo de pisos y locales en Barcelona",
                  "provider": {
                    "@type": "LocalBusiness",
                    "name": "VACIADOR"
                  }
                },
                {
                  "@type": "Service",
                  "name": "Limpieza Post Vaciado",
                  "description": "Limpieza profunda y desinfección tras el vaciado de inmuebles",
                  "provider": {
                    "@type": "LocalBusiness",
                    "name": "VACIADOR"
                  }
                },
                {
                  "@type": "Service",
                  "name": "Síndrome de Diógenes",
                  "description": "Tratamiento especializado para casos de acumulación compulsiva",
                  "provider": {
                    "@type": "LocalBusiness",
                    "name": "VACIADOR"
                  }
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
              <Link href="/servicios" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
                Servicios
              </Link>
              <Link href="/faq" className="text-gray-700 hover:text-blue-600 cursor-pointer">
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
            Servicios profesionales de vaciado en Barcelona
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Ofrecemos servicios integrales especializados en vaciado de pisos y locales, limpieza post vaciado y 
            tratamiento del síndrome de Diógenes. Con más de 15 años de experiencia en Barcelona y provincia, 
            garantizamos un servicio profesional, respetuoso y eficiente para cada situación específica.
          </p>
          <Link href="/contacto" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 cursor-pointer whitespace-nowrap">
            Solicitar presupuesto gratuito
          </Link>
        </div>
      </section>

      {/* Service 1: Vaciado de Pisos */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Vaciado completo de pisos y locales
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Nuestro servicio principal de vaciado de pisos en Barcelona incluye la retirada completa de enseres, 
                muebles y objetos personales. Trabajamos con familias que necesitan vaciar viviendas por herencias, 
                mudanzas, renovaciones o cambio de inquilinos.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Clasificación Previa</h3>
                    <p className="text-gray-600">Separamos objetos de valor, documentos importantes y enseres reutilizables.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Retirada Integral</h3>
                    <p className="text-gray-600">Vaciado completo incluyendo electrodomésticos, muebles y objetos personales.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Gestión Sostenible</h3>
                    <p className="text-gray-600">Reciclaje responsable y donación a organizaciones benéficas cuando es posible.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-blue-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Certificados de Gestión</h3>
                    <p className="text-gray-600">Documentación oficial de la correcta gestión de residuos.</p>
                  </div>
                </div>
              </div>

              <Link href="/contacto" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                Presupuesto Vaciado
              </Link>
            </div>

            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20in%20Barcelona%2C%20workers%20in%20uniform%20carefully%20organizing%20furniture%20and%20belongings%20in%20bright%20empty%20Spanish%20apartment%2C%20moving%20boxes%20stacked%20neatly%2C%20natural%20lighting%20through%20large%20windows%2C%20clean%20organized%20workspace&width=600&height=500&seq=vaciado-service&orientation=landscape"
                alt="Servicio vaciado pisos Barcelona"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service 2: Limpieza Post Vaciado */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20deep%20cleaning%20service%20after%20apartment%20clearance%20in%20Barcelona%2C%20cleaning%20team%20with%20professional%20equipment%20working%20in%20empty%20bright%20Spanish%20apartment%2C%20spotless%20clean%20rooms%2C%20modern%20cleaning%20tools%20and%20supplies%2C%20natural%20lighting&width=600&height=500&seq=limpieza-service&orientation=landscape"
                alt="Limpieza post vaciado Barcelona"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Limpieza post vaciado profesional
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Nuestro servicio de limpieza post vaciado transforma espacios vacíos en ambientes impecables, listos para 
                venta, alquiler o nueva ocupación. Utilizamos productos profesionales y técnicas especializadas para 
                garantizar resultados excepcionales en toda Barcelona.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Limpieza Profunda</h3>
                    <p className="text-gray-600">Limpieza integral de suelos, paredes, techos, ventanas y todas las superficies.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Desinfección Completa</h3>
                    <p className="text-gray-600">Tratamiento desinfectante para eliminar bacterias, virus y malos olores.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Preparación para Venta</h3>
                    <p className="text-gray-600">Limpieza especializada que realza el espacio para presentaciones inmobiliarias.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-green-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Limpieza de Electrodomésticos</h3>
                    <p className="text-gray-600">Limpieza interior y exterior de todos los electrodomésticos que permanezcan.</p>
                  </div>
                </div>
              </div>

              <Link href="/contacto" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 cursor-pointer whitespace-nowrap">
                Presupuesto Limpieza
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service 3: Síndrome de Diógenes */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Tratamiento especializado del síndrome de Diógenes
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Nuestro equipo especializado en síndrome de Diógenes ofrece un servicio sensible y profesional para 
                casos de acumulación compulsiva. Trabajamos con discreción, respeto y comprensión, colaborando con 
                familias y profesionales de la salud mental en Barcelona y provincia.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Evaluación Previa</h3>
                    <p className="text-gray-600">Análisis profesional de la situación y planificación de intervención personalizada.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Intervención Gradual</h3>
                    <p className="text-gray-600">Proceso progresivo respetando los ritmos y necesidades emocionales de la persona.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Recuperación de Objetos</h3>
                    <p className="text-gray-600">Localización y rescate de documentos importantes y objetos de valor personal.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Desinfección Especializada</h3>
                    <p className="text-gray-600">Tratamiento profundo contra gérmenes, insectos y eliminación de olores persistentes.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-purple-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Apoyo Familiar</h3>
                    <p className="text-gray-600">Asesoramiento y apoyo continuo a familiares durante todo el proceso.</p>
                  </div>
                </div>
              </div>

              <Link href="/contacto" className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 cursor-pointer whitespace-nowrap">
                Consulta Especializada
              </Link>
            </div>

            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Sensitive%20professional%20cleaning%20intervention%20for%20hoarding%20situation%2C%20caring%20team%20with%20protective%20equipment%20working%20carefully%20in%20cluttered%20apartment%2C%20respectful%20approach%2C%20soft%20natural%20lighting%2C%20Spanish%20residential%20interior%2C%20compassionate%20service&width=600&height=500&seq=diogenes-service&orientation=landscape"
                alt="Tratamiento síndrome Diógenes Barcelona"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service 4: Pintura y Renovación */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20painting%20service%20in%20empty%20Barcelona%20apartment%2C%20painters%20in%20white%20uniforms%20working%20with%20brushes%20and%20rollers%2C%20freshly%20painted%20bright%20white%20walls%2C%20clean%20modern%20Spanish%20interior%2C%20professional%20painting%20equipment&width=600&height=500&seq=pintura-service&orientation=landscape"
                alt="Servicio pintura Barcelona"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Pintura para vender o alquilar
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Completamos nuestros servicios con pintura profesional que revaloriza su propiedad. Tras el vaciado y 
                limpieza, aplicamos pintura de calidad que transforma espacios, aumentando significativamente las 
                posibilidades de venta o alquiler en el mercado inmobiliario de Barcelona.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-orange-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Preparación de Superficies</h3>
                    <p className="text-gray-600">Lijado, masillado y preparación completa para un acabado perfecto.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-orange-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Pinturas de Calidad</h3>
                    <p className="text-gray-600">Utilizamos pinturas profesionales duraderas y con garantía de acabado.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-orange-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Colores Neutros</h3>
                    <p className="text-gray-600">Selección de colores que maximizan el atractivo para futuros compradores o inquilinos.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <i className="ri-check-line text-orange-600 text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Acabados Especiales</h3>
                    <p className="text-gray-600">Pintura de techos, marcos de ventanas y detalles que marcan la diferencia.</p>
                  </div>
                </div>
              </div>

              <Link href="/contacto" className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 cursor-pointer whitespace-nowrap">
                Presupuesto Pintura
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestro proceso de trabajo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Seguimos un protocolo estructurado que garantiza eficiencia, respeto y resultados excepcionales 
              en cada servicio que realizamos en Barcelona.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Visita Gratuita</h3>
              <p className="text-gray-600">
                Evaluación profesional del espacio y elaboración de presupuesto detallado sin compromiso en Barcelona y provincia.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Planificación</h3>
              <p className="text-gray-600">
                Diseño de estrategia personalizada, coordinación de equipos y establecimiento de cronograma de trabajo.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Ejecución</h3>
              <p className="text-gray-600">
                Desarrollo del servicio con comunicación constante, respeto por los plazos y máxima calidad en cada proceso.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Entrega</h3>
              <p className="text-gray-600">
                Revisión final, entrega de certificados de gestión y seguimiento post-servicio para garantizar satisfacción total.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Precios transparentes y competitivos
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Nuestros precios se calculan de forma transparente según el volumen, complejidad y servicios adicionales. 
            Siempre ofrecemos presupuestos detallados sin sorpresas ni costes ocultos.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vaciado Básico</h3>
              <p className="text-gray-600 mb-6">
                Vaciado estándar de piso o local con clasificación y retirada de enseres. Incluye gestión responsable de residuos.
              </p>
              <div className="text-3xl font-bold text-blue-600 mb-4">Desde 300 €</div>
              <p className="text-sm text-gray-500">*Precio orientativo sujeto a evaluación</p>
            </div>

            <div className="bg-blue-600 text-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">Servicio Completo</h3>
              <p className="mb-6">
                Vaciado + limpieza post vaciado. Solución integral que deja el espacio listo para nueva ocupación.
              </p>
              <div className="text-3xl font-bold mb-4">Desde 400 €</div>
              <p className="text-sm opacity-80">*Precio orientativo sujeto a evaluación</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Casos Especiales</h3>
              <p className="text-gray-600 mb-6">
                Síndrome de Diógenes y situaciones complejas. Evaluación personalizada y tratamiento especializado.
              </p>
              <div className="text-3xl font-bold text-purple-600 mb-4">Consultar</div>
              <p className="text-sm text-gray-500">*Presupuesto personalizado gratuito</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            ¿Necesita alguno de nuestros servicios?
          </h2>
          <p className="text-xl mb-8">
            Contacte con nosotros para una evaluación gratuita y presupuesto personalizado. 
            Atendemos toda Barcelona y provincia con la máxima profesionalidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 cursor-pointer whitespace-nowrap">
              Solicitar presupuesto gratuito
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
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Vaciado de Pisos</li>
                <li>Limpieza Post Vaciado</li>
                <li>Síndrome de Diógenes</li>
                <li>Pintura y Renovación</li>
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
                <p> 690 22 09 44</p>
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
