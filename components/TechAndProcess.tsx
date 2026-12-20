'use client';

import React from 'react';

export const TechAndProcess: React.FC = () => {
  const handleInformeClick = () => {
    if (typeof window !== 'undefined') {
      if ((window as any).dataLayer) {
        (window as any).dataLayer.push({ cta_button_source: 'informe_esval_essbio' });
        (window as any).dataLayer.push({ event: 'lead_whatsapp_button_click' });
      }
      if ((window as any).gtag) {
        (window as any).gtag('event', 'contact', {
          event_category: 'whatsapp',
          event_label: 'informe_esval_essbio',
          send_to: 'AW-18438707677',
        });
      }
    }
  };

  return (
    <section className="bg-white border-y border-gray-200">
      {/* Trust Metrics Bar */}
      <div className="bg-gray-50 border-b border-gray-200 py-8">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-extrabold text-primary">+1.500</span>
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Fugas detectadas en V y VI Región
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-extrabold text-primary">99,4%</span>
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Precisión sin romper pisos ni muros
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-extrabold text-primary">100%</span>
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Atención técnica personalizada
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-extrabold text-primary">Garantía</span>
              <span className="text-xs sm:text-sm font-medium text-gray-600">
                Diagnóstico y reparación respaldada
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Technology & Equipment */}
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-20 max-w-6xl flex flex-col gap-14">
        <div className="flex flex-col gap-3 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Ingeniería y Diagnóstico No Destructivo
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Tecnología de <span className="text-primary">alta precisión</span> en terreno
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            No adivinamos ni picamos por ensayo y error. Cada visita personalizada incluye instrumental profesional calibrado para localizar el punto exacto de la filtración.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tech 1 */}
          <div className="flex flex-col gap-4 p-7 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-lg transition">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Geófono y Ultrasonido</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Detecta frecuencias acústicas producidas por el agua a presión escapando de cañerías subterráneas bajo radier, hormigón, cerámica o jardines.
            </p>
            <span className="text-xs font-semibold text-primary mt-auto">
              Ideal para: Matrices de agua potable y patios
            </span>
          </div>

          {/* Tech 2 */}
          <div className="flex flex-col gap-4 p-7 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-lg transition">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Cámara Termográfica</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Escaneo infrarrojo de alta resolución que visualiza diferencias térmicas y acumulación de humedad detrás de muros, cielos y pisos sin tocar la superficie.
            </p>
            <span className="text-xs font-semibold text-primary mt-auto">
              Ideal para: Agua caliente, losa radiante y muros
            </span>
          </div>

          {/* Tech 3 */}
          <div className="flex flex-col gap-4 p-7 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-lg transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Gas Trazador Certificado</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Inyectamos una mezcla segura e inocua (95% nitrógeno / 5% hidrógeno) que emerge justo en el punto de la rotura, incluso en microfugas silenciosas.
            </p>
            <span className="text-xs font-semibold text-primary mt-auto">
              Ideal para: Piscinas y microfugas profundas
            </span>
          </div>
        </div>

        {/* Protocolo Paso a Paso */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Nuestro protocolo de atención personalizada
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm">
                1
              </span>
              <h4 className="font-bold text-gray-900">Evaluación directa</h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Conversas directo con un especialista para coordinar tu visita en la V o VI Región.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm">
                2
              </span>
              <h4 className="font-bold text-gray-900">Pruebas de presión</h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Aislamos redes de agua fría, caliente, calefacción o piscina para confirmar el circuito afectado.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm">
                3
              </span>
              <h4 className="font-bold text-gray-900">Marcaje exacto</h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Localizamos la fuga con ultrasonido, termografía o gas trazador con margen mínimo.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-full bg-accent text-gray-950 font-bold flex items-center justify-center text-sm">
                4
              </span>
              <h4 className="font-bold text-gray-900">Reparación e Informe</h4>
              <p className="text-xs sm:text-sm text-gray-600">
                Reparación puntual garantizada y entrega de informe técnico para sanitarias o seguros.
              </p>
            </div>
          </div>
        </div>

        {/* Informe Técnico Esval / Essbio Banner */}
        <div className="rounded-3xl bg-[#310060] text-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="flex flex-col gap-3 max-w-2xl text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Respaldo Técnico Certificado — V y VI Región
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold">
              ¿Te llegó una cuenta de agua excesiva?
            </h3>
            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              Entregamos <strong>Informe Técnico detallado</strong> para respaldar solicitudes de rebaja por fuga no visible ante <strong>Esval (V Región)</strong>, <strong>Essbio (VI Región)</strong> y compañías de seguros de hogar.
            </p>
          </div>
          <a
            href="https://api.whatsapp.com/send?phone=56934075797&text=Hola%20Home%20Fugas,%20necesito%20detecci%C3%B3n%20de%20fuga%20e%20informe%20t%C3%A9cnico"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleInformeClick}
            className="px-7 py-4 rounded-full bg-accent hover:bg-accent-hover text-gray-950 font-bold text-sm sm:text-base shadow-lg transition whitespace-nowrap"
          >
            Solicitar diagnóstico + informe
          </a>
        </div>
      </div>
    </section>
  );
};
