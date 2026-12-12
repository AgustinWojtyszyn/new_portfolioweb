import { type Language } from '@/lib/site';
import { Arrow } from './symbols';

// Each cover is a small edition of a geometric print, constructed from one repeated shape.
const editions = [
  {
    slug: 'servifood-orders',
    color: '#ff592d',
    es: ['Pedidos y distribución', 'Del menú al remito de entrega'],
    en: ['Orders & delivery', 'From menu to delivery note'],
  },
  {
    slug: 'ep-consultora-sgi',
    color: '#c5c5f2',
    es: ['Gestión documental', 'Versiones, revisiones y normas ISO'],
    en: ['Document management', 'Versions, reviews and ISO standards'],
  },
  {
    slug: 'servifood-analytics',
    color: '#bbd5ca',
    es: ['Análisis de calidad', 'De Excel a indicadores e inspecciones'],
    en: ['Quality analytics', 'From Excel to insights and inspections'],
  },
  {
    slug: 'servifood-tracking',
    color: '#f5c860',
    es: ['Mantenimiento', 'Trabajos, vehículos y activos de planta'],
    en: ['Maintenance', 'Jobs, vehicles and plant assets'],
  },
  {
    slug: 'rpg-premium',
    color: '#e5aea6',
    es: ['RPG Premium', 'Roguelite en desarrollo para PC y Android'],
    en: ['RPG Premium', 'A roguelite in development for PC and Android'],
  },
  {
    slug: 'vida',
    color: '#d4d4c6',
    es: ['VIDA', 'Simulador de vida · Jugar en el navegador'],
    en: ['VIDA', 'Life simulator · Play in your browser'],
  },
];
const steps = Array.from({ length: 32 }, (_, i) => i);

export function Print({ slug }: { slug: string }) {
  const index = editions.findIndex((e) => e.slug === slug);
  const edition = editions[index];
  if (!edition) return null;
  return (
    <div
      aria-hidden="true"
      className="cover"
      style={{ backgroundColor: edition.color, viewTransitionName: 'cover-' + slug }}
    >
      <svg viewBox="-320 -190 640 380" fill="none" stroke="currentColor" strokeWidth="2.8">
        <g className="figure">
          {steps.map((i) => {
            switch (index) {
              case 0:
                return (
                  <ellipse
                    key={i}
                    rx="138"
                    ry="60"
                    transform={'rotate(' + i * 5.625 + ') translate(34 0)'}
                  />
                );
              case 1:
                return (
                  <rect
                    key={i}
                    x="-132"
                    y="-80"
                    width="264"
                    height="160"
                    fill={edition.color}
                    transform={'translate(0 ' + (80 - i * 5) + ') skewY(-16) scale(1 .6)'}
                  />
                );
              case 2:
                return (
                  <ellipse
                    key={i}
                    rx="60"
                    ry="113"
                    transform={'translate(' + (i * 8 - 124) + ' 0) rotate(' + (i * 4 - 62) + ')'}
                  />
                );
              case 3:
                return (
                  <path
                    key={i}
                    d="M-12 62 22 173 44 168Z"
                    fill="currentColor"
                    transform={'rotate(' + i * 11.25 + ')'}
                  />
                );
              case 4:
                return (
                  <rect
                    key={i}
                    width="230"
                    height="230"
                    x="-115"
                    y="-115"
                    transform={'rotate(' + (i * 4 + 45) + ') scale(' + (1 - i * 0.029) + ')'}
                  />
                );
              default:
                return <circle key={i} cx="70" r="92" transform={'rotate(' + i * 11.25 + ')'} />;
            }
          })}
        </g>
      </svg>
      <span>AW &nbsp; / &nbsp; 0{index + 1}</span>
      <b>+</b>
    </div>
  );
}

export function Work({ lang }: { lang: Language }) {
  const es = lang === 'es';
  return (
    <section className="work" id="work">
      <div className="wrap block">
        <h2>
          {es ? 'Proyectos' : 'Projects'}
          <i>.</i>
        </h2>
        <div className="collection">
          {editions.map((item) => (
            <a key={item.slug} href={item.slug === 'vida' ? '/vida' : '/' + lang + '/work/' + item.slug}>
              <Print slug={item.slug} />
              <div className="caption">
                <h3>{item[lang][0]}</h3>
                <p>{item[lang][1]}</p>
                <Arrow />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
