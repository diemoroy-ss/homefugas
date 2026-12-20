'use client';

import React from 'react';

export const Footer: React.FC = () => {
  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined') {
      if ((window as any).dataLayer) {
        (window as any).dataLayer.push({ cta_button_source: 'footer_whatsapp' });
        (window as any).dataLayer.push({ event: 'lead_whatsapp_button_click' });
      }
      if ((window as any).gtag) {
        (window as any).gtag('event', 'contact', {
          event_category: 'whatsapp',
          event_label: 'footer_whatsapp',
          send_to: 'AW-18438707677',
        });
      }
    }
  };

  return (
    <footer className="bg-[#310060] text-white py-10 md:pt-20">
      <div className="container flex flex-col items-center gap-10 md:gap-20 mx-auto px-4 md:px-8 max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between w-full">
          {/* Logo & Description */}
          <div className="flex flex-col gap-8 max-w-md">
            <div className="flex flex-col items-center gap-4 md:items-start">
              <img
                src="/assets/images/home-fugas-logo.svg"
                alt="Logo Home Fugas"
                className="w-32 h-auto"
              />
              <p className="text-center md:text-left text-white/90 text-sm leading-relaxed">
                Especialistas en detección de fugas de agua sin romper en casas, piscinas, calefacción y tuberías. Atención personalizada y directa en toda la V Región (Valparaíso) y VI Región (O&apos;Higgins).
              </p>
            </div>
            <div className="flex flex-col items-center gap-1 md:items-start">
              <h4 className="text-lg font-bold">Escríbenos</h4>
              <a
                href="mailto:contacto@homefugas.cl"
                className="text-accent font-semibold hover:underline"
              >
                contacto@homefugas.cl
              </a>
            </div>
          </div>

          {/* V & VI Region Location Info */}
          <div className="flex flex-col gap-6 max-w-md">
            <div className="flex flex-col items-center gap-2 md:items-start">
              <h4 className="text-lg font-bold text-accent">Atención Personalizada — V y VI Región</h4>
              <ul className="space-y-2 text-sm text-white/90">
                <li className="text-center md:text-left">
                  <strong className="text-white">WhatsApp &amp; Emergencias:</strong>{' '}
                  <a
                    href="https://api.whatsapp.com/send?phone=56934075797"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="text-accent font-semibold hover:underline"
                  >
                    +56 9 3407 5797
                  </a>
                </li>

                <li className="text-center md:text-left text-xs text-white/75">
                  <strong className="text-white/90">V Región:</strong> Viña del Mar, Valparaíso, Concón, Reñaca, Quilpué, Villa Alemana, Quillota, San Antonio, Los Andes.
                </li>
                <li className="text-center md:text-left text-xs text-white/75">
                  <strong className="text-white/90">VI Región:</strong> Rancagua, Machalí, San Fernando, Rengo, Santa Cruz, Graneros, San Vicente, Pichilemu.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center w-full gap-4 pt-6 border-t border-white/20 md:flex-row md:justify-between text-xs text-white/70">
          <p>HomeFugas.cl © 2026 - Todos los derechos reservados. Atención personalizada en V y VI Región.</p>
        </div>
      </div>
    </footer>
  );
};
