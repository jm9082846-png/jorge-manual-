import React from 'react';
import { SectionData } from './types';

export const BRAND_COLORS = [
  { name: 'JLM Copper', hex: '#b37a32', bg: '#b37a32' },
  { name: 'Rich Black', hex: '#0d0e11', bg: '#0d0e11' },
  { name: 'Off White', hex: '#f2f2f2', bg: '#f2f2f2', border: true },
  { name: 'Gris Técnico', hex: '#8a8f96', bg: '#8a8f96' },
];

export const SECTIONS: SectionData[] = [
  {
    id: 'identidad',
    title: '1. La Marca',
    subtitle: 'Esencia y Valores',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-brand-muted text-lg max-w-3xl">
          La identidad de <strong className="text-white font-semibold">JLM Diseño y Vinilo</strong> transmite profesionalismo, precisión y exclusividad en el sector del detailing y personalización automotriz.
        </p>
        <p className="mb-8 leading-relaxed text-brand-muted text-lg max-w-3xl">
          Nuestra marca no solo decora vehículos; los transforma y protege. Cada aplicación visual debe respetar nuestra máxima de "Elegancia Minimalista" y alto contraste.
        </p>
        <div className="group relative border border-white/10 rounded-lg overflow-hidden shadow-2xl cursor-zoom-in transition-transform hover:-translate-y-1 hover:border-brand-accent/50">
           <img 
            src="https://i.postimg.cc/0yj1VzmW/logo-JLM-removebg-preview.png" 
            alt="Logo Principal" 
            className="w-full h-auto object-cover bg-gradient-to-b from-white/5 to-transparent p-12"
            data-lightbox
          />
        </div>
      </>
    )
  },
  {
    id: 'concepto',
    title: '2. Concepto',
    subtitle: 'Génesis del Logotipo',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-brand-muted text-lg max-w-3xl">
          El isotipo nace de la fusión de las iniciales "JLM" entrelazadas con formas que evocan escudos y aerodinámica. Representa la dualidad de nuestro servicio: <strong className="text-white font-semibold">Protección (Vinilo PPF)</strong> y <strong className="text-white font-semibold">Estética (Diseño)</strong>.
        </p>
        <p className="mb-8 leading-relaxed text-brand-muted text-lg max-w-3xl">
          Se ha optado por una tipografía geométrica sólida para denotar estabilidad y confianza técnica.
        </p>
      </>
    )
  },
  {
    id: 'modulacion',
    title: '3. Construcción',
    subtitle: 'Retícula y Proporciones',
    content: (
      <>
        <p className="mb-8 leading-relaxed text-brand-muted text-lg max-w-3xl">
          Para garantizar la perfecta reproducción del logotipo en cualquier soporte, se ha establecido una pauta de construcción basada en el módulo "X".
        </p>
        <div className="group relative border border-white/10 rounded-lg overflow-hidden shadow-2xl cursor-zoom-in transition-transform hover:-translate-y-1 hover:border-brand-accent/50">
          <img 
            src="https://i.postimg.cc/xdKRqtwc/1763123382440.png" 
            alt="Retícula de Construcción" 
            className="w-full h-auto object-cover"
            data-lightbox
          />
        </div>
      </>
    )
  },
  {
    id: 'proteccion',
    title: '4. Área de Respeto',
    subtitle: 'Espacio Vital',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-brand-muted text-lg max-w-3xl">
          El área de protección asegura la legibilidad del logotipo separándolo de otros elementos gráficos. Este espacio equivale a la altura de la letra "J" alrededor de todo el perímetro.
        </p>
        <div className="border-l-2 border-brand-accent pl-4 py-2 text-brand-muted italic bg-white/5 rounded-r">
          Ningún texto, fotografía o borde de página puede invadir este espacio invisible.
        </div>
      </>
    )
  },
  {
    id: 'colores',
    title: '5. Sistema de Color',
    subtitle: 'Paleta Corporativa',
    content: (
      <>
        <p className="mb-8 leading-relaxed text-brand-muted text-lg max-w-3xl">
          Nuestros colores son una declaración de intenciones. Haz clic en cualquier tarjeta para copiar el código HEX.
        </p>
      </>
    )
  },
  {
    id: 'typography',
    title: '6. Tipografía',
    subtitle: 'La Voz de la Marca',
    content: (
      <>
        <div className="space-y-6 mb-12">
            <p className="leading-relaxed text-brand-muted text-lg max-w-3xl">
                <strong className="text-white block mb-1 font-clash text-xl">Titulares (Clash Display)</strong>
                Usada para encabezados de alto impacto. Moderna, tecnológica y elegante.
            </p>
            <p className="leading-relaxed text-brand-muted text-lg max-w-3xl">
                <strong className="text-white block mb-1 font-satoshi text-xl">Cuerpo (Satoshi)</strong>
                Usada para textos largos y lectura. Geométrica, limpia y altamente legible.
            </p>
        </div>
        <div className="p-8 border border-white/10 rounded-lg bg-white/5">
            <div className="font-clash text-4xl md:text-6xl text-brand-accent mb-4">Aa Bb Cc 123</div>
            <div className="font-satoshi text-xl text-brand-text leading-relaxed">
                El veloz murciélago hindú comía feliz cardillo y kiwi. La cigüeña tocaba el saxofón detrás del palenque de paja.
            </div>
        </div>
      </>
    )
  },
  {
    id: 'usos',
    title: '7. Usos',
    subtitle: 'Normativa Visual',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-brand-muted text-lg max-w-3xl">
          Es vital mantener la integridad visual de la marca. A continuación se listan prácticas aceptadas y prohibidas.
        </p>
        <ul className="space-y-4 text-brand-muted text-lg ml-4">
            <li className="flex items-start"><span className="mr-3 select-none">✅</span> Usar el logo en blanco sobre fondos oscuros (fotografía o negro).</li>
            <li className="flex items-start"><span className="mr-3 select-none">✅</span> Usar la versión en negro únicamente sobre fondos muy claros.</li>
            <li className="flex items-start"><span className="mr-3 select-none">❌</span> No deformar, estirar o cambiar las proporciones.</li>
            <li className="flex items-start"><span className="mr-3 select-none">❌</span> No aplicar sombras paralelas (drop shadow) al logotipo.</li>
        </ul>
      </>
    )
  },
  {
    id: 'aplicaciones',
    title: '8. Aplicaciones',
    subtitle: 'La Marca en el Mundo Real',
    content: (
      <>
        <p className="mb-6 leading-relaxed text-brand-muted text-lg max-w-3xl">
          Ejemplos de cómo la marca cobra vida en vehículos, uniformes y papelería.
        </p>
        <p className="text-sm text-brand-muted/50 italic border border-dashed border-white/20 p-8 text-center rounded-lg">
          (Imágenes de mockups pendientes de sesión fotográfica)
        </p>
      </>
    )
  }
];