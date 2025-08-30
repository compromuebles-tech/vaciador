
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Empresa - VACIADOR | Especialistas en Vaciado Barcelona',
  description: 'Conoce VACIADOR, empresa líder en vaciado de pisos Barcelona desde 2008. Equipo profesional, asegurado y especializado en síndrome de Diógenes.',
  keywords: 'empresa vaciado pisos Barcelona, historia VACIADOR, equipo profesional vaciado, experiencia vaciado Barcelona',
  openGraph: {
    title: 'Empresa - VACIADOR | Especialistas en Vaciado Barcelona',
    description: 'Conoce VACIADOR, empresa líder en vaciado de pisos Barcelona desde 2008. Equipo profesional, asegurado y especializado en síndrome de Diógenes.',
    type: 'website',
    locale: 'es_ES',
    url: 'https://vaciador.barcelona/empresa',
    siteName: 'VACIADOR',
    images: [
      {
        url: 'https://readdy.ai/api/search-image?query=Professional%20vaciado%20company%20office%20in%20Barcelona%20with%20team%20meeting%2C%20modern%20Spanish%20business%20interior%2C%20employees%20discussing%20project%20plans%2C%20clean%20corporate%20environment%2C%20natural%20lighting%2C%20professional%20atmosphere&width=1200&height=630&seq=empresa-og&orientation=landscape',
        width: 1200,
        height: 630,
        alt: 'VACIADOR Empresa - Equipo profesional vaciado Barcelona',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Empresa - VACIADOR | Especialistas en Vaciado Barcelona',
    description: 'Conoce VACIADOR, empresa líder en vaciado de pisos Barcelona desde 2008. Equipo profesional, asegurado y especializado en síndrome de Diógenes.',
    images: ['https://readdy.ai/api/search-image?query=Professional%20vaciado%20company%20office%20in%20Barcelona%20with%20team%20meeting%2C%20modern%20Spanish%20business%20interior%2C%20employees%20discussing%20project%20plans%2C%20clean%20corporate%20environment%2C%20natural%20lighting%2C%20professional%20atmosphere&width=1200&height=630&seq=empresa-og&orientation=landscape'],
  },
  alternates: {
    canonical: 'https://vaciador.barcelona/empresa',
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

export default function Empresa() {
  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Empresa - VACIADOR | Especialistas en Vaciado Barcelona",
            "description": "Conoce VACIADOR, empresa líder en vaciado de pisos Barcelona desde 2008. Equipo profesional, asegurado y especializado en síndrome de Diógenes.",
            "url": "https://vaciador.barcelona/empresa",
            "isPartOf": {
              "@type": "WebSite",
              "name": "VACIADOR",
              "url": "https://vaciador.barcelona"
            },
            "about": {
              "@type": "Organization",
              "name": "VACIADOR",
              "foundingDate": "2008",
              "description": "Empresa líder en vaciado de pisos Barcelona desde 2008",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Barcelona",
                "addressRegion": "Cataluña",
                "addressCountry": "ES"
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
                  "name": "Empresa",
                  "item": "https://vaciador.barcelona/empresa"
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
              <Link href="/empresa" className="text-blue-600 font-semibold hover:text-blue-700 cursor-pointer">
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
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Nuestra empresa: 15 años transformando espacios
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                VACIADOR nació en 2008 con una misión clara: ofrecer servicios profesionales de vaciado de pisos en Barcelona 
                con el máximo respeto hacia nuestros clientes y el medio ambiente. Desde entonces, hemos ayudado a más de 
                2.500 familias a resolver situaciones complejas relacionadas con herencias, mudanzas y casos especiales como 
                el síndrome de Diógenes.
              </p>
              <Link href="/contacto" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                Solicitar Presupuesto
              </Link>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20vaciado%20company%20office%20in%20Barcelona%20with%20team%20meeting%2C%20modern%20Spanish%20business%20interior%2C%20employees%20discussing%20project%20plans%2C%20clean%20corporate%20environment%2C%20natural%20lighting%2C%20professional%20atmosphere&width=600&height=500&seq=company-office&orientation=landscape"
                alt="Oficina VACIADOR Barcelona"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Nuestra historia y evolución
          </h2>
          
          <div className="space-y-12">
            <div className="flex items-start">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                <span className="text-2xl font-bold text-blue-600">2008</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Los Inicios</h3>
                <p className="text-gray-600 mb-4">
                  Fundamos VACIADOR tras identificar una necesidad real en Barcelona: familias que necesitaban ayuda profesional 
                  para vaciar pisos tras herencias o mudanzas. Comenzamos con un pequeño equipo de 3 personas y una furgoneta, 
                  pero con una gran determinación de hacer las cosas bien.
                </p>
                <p className="text-gray-600">
                  Desde el primer día establecimos nuestros valores fundamentales: respeto hacia los clientes, gestión responsable 
                  de los enseres y precios justos y transparentes. Estos principios nos han acompañado durante todo nuestro crecimiento.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                <span className="text-2xl font-bold text-green-600">2012</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Especialización y Crecimiento</h3>
                <p className="text-gray-600 mb-4">
                  Ampliamos nuestros servicios para incluir la limpieza post vaciado y comenzamos a especializarnos en casos 
                  de síndrome de Diógenes. Esta especialización nos permitió ayudar a familias en situaciones muy delicadas, 
                  desarrollando protocolos específicos y formando a nuestro equipo en sensibilidad y psicología básica.
                </p>
                <p className="text-gray-600">
                  Durante estos años, establecimos colaboraciones con trabajadores sociales, psicólogos y organizaciones benéficas 
                  para ofrecer un servicio integral que va más allá del simple vaciado.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                <span className="text-2xl font-bold text-purple-600">2018</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Expansión y Tecnología</h3>
                <p className="text-gray-600 mb-4">
                  Expandimos nuestro área de servicio a toda la provincia de Barcelona y modernizamos nuestros procesos. 
                  Incorporamos tecnología para optimizar rutas, gestionar inventarios y mantener comunicación constante con 
                  nuestros clientes durante todo el proceso de vaciado.
                </p>
                <p className="text-gray-600">
                  También implementamos nuestro programa de sostenibilidad ambiental, aumentando significativamente el porcentaje 
                  de enseres reciclados y donados a organizaciones benéficas.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                <span className="text-2xl font-bold text-orange-600">2024</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Líderes del Sector</h3>
                <p className="text-gray-600 mb-4">
                  Hoy somos la empresa de referencia en vaciado de pisos en Barcelona, con un equipo de 15 profesionales 
                  y más de 2.500 vaciados realizados. Hemos mantenido nuestra esencia familiar mientras adoptamos las mejores 
                  prácticas del sector.
                </p>
                <p className="text-gray-600">
                  Continuamos innovando y mejorando nuestros servicios, siempre con el objetivo de superar las expectativas 
                  de nuestros clientes y contribuir positivamente a nuestra comunidad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestros valores y compromiso
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Estos valores guían cada uno de nuestros servicios y definen la forma en que trabajamos con nuestros clientes 
              en Barcelona y toda la provincia.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-heart-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Respeto y Sensibilidad</h3>
              <p className="text-gray-600">
                Entendemos que cada vaciado tiene una historia emocional detrás. Tratamos los enseres y recuerdos de nuestros 
                clientes con el máximo respeto, especialmente en casos de herencias o situaciones familiares complejas.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-leaf-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Responsabilidad Ambiental</h3>
              <p className="text-gray-600">
                Más del 70% de los enseres que gestionamos se reciclan o se donan a organizaciones benéficas. 
                Trabajamos activamente para minimizar el impacto ambiental de nuestros servicios en Barcelona.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Profesionalidad</h3>
              <p className="text-gray-600">
                Equipo totalmente asegurado, formado y con experiencia. Cumplimos todos los plazos acordados y mantenemos 
                comunicación constante con nuestros clientes durante todo el proceso de vaciado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestro equipo profesional
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un equipo multidisciplinar con la experiencia y sensibilidad necesarias para abordar cualquier tipo de vaciado 
              en Barcelona y provincia.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20Spanish%20business%20man%20in%20his%2040s%2C%20confident%20smile%2C%20wearing%20business%20casual%20shirt%2C%20clean%20modern%20office%20background%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20trustworthy%20appearance&width=300&height=300&seq=team-director&orientation=squarish"
                alt="Director General"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Carles Martínez</h3>
              <p className="text-blue-600 font-semibold mb-2">Director General</p>
              <p className="text-gray-600 text-sm">
                Fundador de VACIADOR con más de 15 años especializándose en vaciado de pisos y gestión de situaciones familiares complejas.
              </p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20Spanish%20woman%20in%20her%2030s%2C%20friendly%20smile%2C%20wearing%20business%20attire%2C%20modern%20office%20setting%2C%20professional%20headshot%20photography%2C%20natural%20lighting%2C%20approachable%20demeanor&width=300&height=300&seq=team-coordinator&orientation=squarish"
                alt="Coordinadora de Servicios"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Laura Orriols</h3>
              <p className="text-green-600 font-semibold mb-2">Coordinadora de Servicios</p>
              <p className="text-gray-600 text-sm">
                Psicóloga especializada en acompañamiento familiar y coordinación de equipos en casos de síndrome de Diógenes.
              </p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20Spanish%20man%20in%20his%2030s%2C%20wearing%20work%20uniform%2C%20confident%20expression%2C%20industrial%20background%2C%20professional%20worker%20portrait%2C%20natural%20lighting%2C%20reliable%20appearance&width=300&height=300&seq=team-supervisor&orientation=squarish"
                alt="Supervisor de Equipo"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Miquel Crisol</h3>
              <p className="text-purple-600 font-semibold mb-2">Supervisor de Equipo</p>
              <p className="text-gray-600 text-sm">
                Responsable de coordinación de equipos de trabajo y logística. Especialista en optimización de procesos de vaciado.
              </p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20Spanish%20woman%20in%20her%2040s%2C%20wearing%20casual%20business%20attire%2C%20warm%20smile%2C%20office%20environment%2C%20professional%20headshot%20style%2C%20natural%20lighting%2C%20experienced%20professional%20look&width=300&height=300&seq=team-admin&orientation=squarish"
                alt="Administración"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Anna Fábregas</h3>
              <p className="text-orange-600 font-semibold mb-2">Administración</p>
              <p className="text-gray-600 text-sm">
                Gestión de presupuestos, seguros y atención al cliente. Garantiza que todos los procesos administrativos sean transparentes y eficientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Nuestra misión y visión
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Misión</h3>
              <p className="text-lg">
                Ayudar a las familias de Barcelona a resolver situaciones complejas relacionadas con el vaciado de pisos, 
                ofreciendo un servicio profesional, respetuoso y sostenible que supere sus expectativas y les proporcione 
                tranquilidad en momentos difíciles.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Visión</h3>
              <p className="text-lg">
                Ser la empresa de referencia en vaciado de pisos en Catalunya, reconocida por nuestra excelencia en el servicio, 
                innovación en procesos y compromiso con la sostenibilidad ambiental y el bienestar de nuestros clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Certificaciones y garantías
            </h2>
            <p className="text-xl text-gray-600">
              Trabajamos con todas las garantías legales y seguros necesarios para su total tranquilidad
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Seguro RC</h3>
              <p className="text-gray-600 text-sm">Póliza de responsabilidad civil hasta 300.000€</p>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-truck-line text-3xl text-green-600"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Seguro Mercancías</h3>
              <p className="text-gray-600 text-sm">Cobertura total durante transporte y manipulación</p>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-file-text-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Licencias</h3>
              <p className="text-gray-600 text-sm">Todas las autorizaciones municipales y autonómicas</p>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-recycle-line text-3xl text-orange-600"></i>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Gestión Autorizada</h3>
              <p className="text-gray-600 text-sm">Gestor autorizado de residuos por la Generalitat</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            ¿Necesita nuestros servicios?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Con más de 15 años de experiencia en Barcelona, estamos preparados para ayudarle. 
            Contacte con nosotros para un presupuesto personalizado y sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 cursor-pointer whitespace-nowrap">
              Solicitar Presupuesto
            </Link>
            <Link href="/servicios" className="bg-gray-100 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-200 cursor-pointer whitespace-nowrap">
              Ver Servicios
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
