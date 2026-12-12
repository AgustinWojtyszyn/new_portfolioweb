import { type Language } from '@/lib/site';
import { Arrow } from './symbols';
import { Exhibit, Dispatch } from './exhibit';
import { Dunes } from './dunes';

const cases = [
  {
    slug: 'servifood-orders',
    name: 'ServiFood',
    es: [
      'Pedidos y distribución',
      'Un almuerzo se pide desde el móvil. Ese mismo pedido organiza la producción en cocina, imprime una etiqueta y llega al remito de entrega.',
    ],
    en: [
      'Orders & delivery',
      'A lunch order starts on a phone. That same order shapes the kitchen’s production list, generates a label and appears on the delivery note.',
    ],
  },
  {
    slug: 'ep-consultora-sgi',
    name: 'EP GESTIÓN',
    es: [
      'Sistema de gestión integrado',
      '¿Cuál es la versión vigente y quién la aprobó? Construí un SGI para que cada empresa pueda responder ambas preguntas desde el documento.',
    ],
    en: [
      'Integrated management system',
      'Which version is current and who approved it? I built a platform where each company can find both answers right on the document.',
    ],
  },
  {
    slug: 'servifood-analytics',
    name: 'ServiFood Analytics',
    es: [
      'Control de calidad',
      'De las planillas de inspección a un panel que permite ubicar desvíos por área y categoría.',
    ],
    en: [
      'Quality control',
      'From inspection spreadsheets to a dashboard that pinpoints deviations by area and category.',
    ],
  },
  {
    slug: 'servifood-tracking',
    name: 'ServiFood Tracking',
    es: [
      'Mantenimiento',
      'Un registro común para los trabajos en planta, el estado de la flota y los próximos vencimientos.',
    ],
    en: [
      'Maintenance',
      'A shared record of plant repairs, fleet status and upcoming maintenance deadlines.',
    ],
  },
];

export function Stage({ slug, lang }: { slug: string; lang: Language }) {
  const es = lang === 'es';
  const kind =
    slug === 'servifood-orders'
      ? 'food'
      : slug === 'ep-consultora-sgi'
        ? 'sgi'
        : slug === 'servifood-analytics'
          ? 'quality'
          : null;
  if (!kind && slug !== 'servifood-tracking') return null;
  return (
    <div className="plate">
      <div className="frame" style={{ viewTransitionName: 'cover-' + slug }}>
        {kind ? <Exhibit kind={kind} lang={lang} /> : <Dispatch lang={lang} />}
      </div>
      {kind && (
        <small>
          {kind === 'quality'
            ? es
              ? 'Capturas de la aplicación'
              : 'Application screenshots'
            : es
              ? 'Interfaz real · Datos de ejemplo'
              : 'Actual interface · Sample data'}
        </small>
      )}
    </div>
  );
}

export function Work({ lang }: { lang: Language }) {
  const es = lang === 'es';
  return (
    <div className="work">
      <section className="wrap block" id="work">
        <h2>
          {es ? 'Proyectos' : 'Projects'}
          <i>.</i>
        </h2>
        <div className="collection">
          {cases.map(({ slug, name, ...copy }, i) => (
            <article key={slug}>
              <Stage slug={slug} lang={lang} />
              <div className="caption">
                <span className="micro">
                  0{i + 1}　/　{copy[lang][0]}
                </span>
                <h3>{name}</h3>
                <p>{copy[lang][1]}</p>
                <a
                  href={'/' + lang + '/work/' + slug}
                  aria-label={(es ? 'Ver caso · ' : 'View case · ') + name}
                >
                  {es ? 'Ver caso' : 'View case'}
                  <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap block" id="games">
        <h2>
          {es ? 'Videojuegos' : 'Games'}
          <i>.</i>
        </h2>
        <div className="games">
          <article>
            <Dunes lang={lang} />
            <div className="caption">
              <span className="micro">Android　/　Canvas 2D</span>
              <h3>Somewhere in the Dunes</h3>
              <p>
                {es
                  ? 'Un toque para saltar. El resto depende del ritmo de las pendientes. Adapté mi juego para Android a una carrera de 300 metros en el navegador.'
                  : 'One tap to jump. The rest is about the rhythm of the slopes. I adapted my Android game into a 300-metre browser run.'}
              </p>
            </div>
          </article>
          <article>
            <Exhibit kind="road" lang={lang} />
            <div className="caption">
              <span className="micro">Three.js　/　Rapier</span>
              <h3>Midnight Pass</h3>
              <p>
                {es
                  ? 'Un juego de conducción 3D con carreteras que se generan por tramos y suspensión independiente para cada rueda. Las tres vistas son capturas del juego.'
                  : 'A 3D driving game with roads generated one section at a time and independent suspension on each wheel. All three views are in-game captures.'}
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
