
import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTopButton from "@/components/BackToTopButton";

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vaciado de Pisos Barcelona | VACIADOR - Presupuesto Gratuito",
  description: "Especialistas en vaciado de pisos Barcelona desde 2008. Limpieza post vaciado, síndrome de Diógenes. Presupuesto gratuito. Servicio profesional asegurado.",
  keywords: "vaciado pisos Barcelona, limpieza post vaciado, síndrome Diógenes Barcelona, vaciado locales Barcelona",
  openGraph: {
    title: "Vaciado de Pisos Barcelona | VACIADOR - Presupuesto Gratuito",
    description: "Especialistas en vaciado de pisos Barcelona desde 2008. Limpieza post vaciado, síndrome de Diógenes. Presupuesto gratuito. Servicio profesional asegurado.",
    type: "website",
    locale: "es_ES",
    url: "https://vaciador.barcelona",
    siteName: "VACIADOR",
    images: [
      {
        url: "https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20team%20working%20in%20empty%20modern%20Spanish%20apartment%20with%20moving%20boxes%20and%20cleaning%20equipment%2C%20natural%20lighting%20through%20large%20windows%2C%20minimalist%20clean%20aesthetic%2C%20professional%20workers%20in%20uniform%20organizing%20belongings%20in%20bright%20spacious%20room&width=1200&height=630&seq=og-image&orientation=landscape",
        width: 1200,
        height: 630,
        alt: "VACIADOR - Servicio profesional de vaciado de pisos en Barcelona",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaciado de Pisos Barcelona | VACIADOR - Presupuesto Gratuito",
    description: "Especialistas en vaciado de pisos Barcelona desde 2008. Limpieza post vaciado, síndrome de Diógenes. Presupuesto gratuito.",
    images: ["https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20team%20working%20in%20empty%20modern%20Spanish%20apartment%20with%20moving%20boxes%20and%20cleaning%20equipment%2C%20natural%20lighting%20through%20large%20windows%2C%20minimalist%20clean%20aesthetic%2C%20professional%20workers%20in%20uniform%20organizing%20belongings%20in%20bright%20spacious%20room&width=1200&height=630&seq=og-image&orientation=landscape"],
  },
  alternates: {
    canonical: "https://vaciador.barcelona",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning={true}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "VACIADOR",
              "image": "https://readdy.ai/api/search-image?query=Professional%20apartment%20clearing%20service%20team%20working%20in%20empty%20modern%20Spanish%20apartment%20with%20moving%20boxes%20and%20cleaning%20equipment%2C%20natural%20lighting%20through%20large%20windows%2C%20minimalist%20clean%20aesthetic%2C%20professional%20workers%20in%20uniform%20organizing%20belongings%20in%20bright%20spacious%20room&width=1200&height=630&seq=og-image&orientation=landscape",
              "description": "Especialistas en vaciado de pisos Barcelona desde 2008. Limpieza post vaciado, síndrome de Diógenes. Presupuesto gratuito. Servicio profesional asegurado.",
              "url": "https://vaciador.barcelona",
              "telephone": "+34690220944",
              "email": "info@vaciadodepisos.nom.es",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Barcelona",
                "addressRegion": "Cataluña",
                "addressCountry": "ES"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 41.3828939,
                "longitude": 2.1734035
              },
              "openingHours": "Mo-Sa 08:00-20:00",
              "priceRange": "€€",
              "areaServed": [
                {
                  "@type": "City",
                  "name": "Barcelona"
                },
                {
                  "@type": "State",
                  "name": "Cataluña"
                }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Servicios de Vaciado",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Vaciado de Pisos",
                      "description": "Servicio profesional de vaciado completo de pisos y locales en Barcelona"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Limpieza Post Vaciado",
                      "description": "Limpieza profunda y desinfección tras el vaciado de inmuebles"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Síndrome de Diógenes",
                      "description": "Tratamiento especializado para casos de acumulación compulsiva"
                    }
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "bestRating": "5",
                "worstRating": "1",
                "ratingCount": "147"
              },
              "review": [
                {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "María Carmen R."
                  },
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                  },
                  "reviewBody": "Servicio excepcional. Vaciaron el piso de mi madre fallecida con mucho respeto y profesionalidad. El precio fue muy justo y cumplieron con todos los plazos acordados."
                }
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased`}
      >
        {children}
        <WhatsAppButton />
        <BackToTopButton />
      </body>
    </html>
  );
}
