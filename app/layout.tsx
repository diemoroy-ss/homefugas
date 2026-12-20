import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Home Fugas - Detección y Reparación de Fugas de Agua | V y VI Región',
  description:
    'Expertos en detección de fugas de agua sin romper con ultrasonido, gas trazador y termografía. Atención personalizada en la V Región (Valparaíso, Viña del Mar, Concón, Quilpué) y VI Región (Rancagua, Machalí, San Fernando, Rengo). Informe para Esval y Essbio.',
  keywords: [
    'detección de fugas valparaíso',
    'detección de fugas viña del mar',
    'detección de fugas rancagua',
    'detección de fugas machalí',
    'detección de fugas san fernando',
    'fugas de agua concón',
    'gas trazador valparaíso',
    'ultrasonido fugas de agua',
    'reparación de fugas sin romper',
    'informe tecnico esval essbio',
  ],
  icons: {
    icon: '/assets/images/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-THC7MZNX');`,
          }}
        />

        {/* Google tag (gtag.js) - Google Ads & GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18438707677"
          strategy="afterInteractive"
        />
        <Script
          id="google-ads-gtag"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-18438707677');
              gtag('config', 'G-ZX5SBTWNE9');
            `,
          }}
        />
      </head>
      <body className="text-gray-700 bg-gray-100 antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-THC7MZNX"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
