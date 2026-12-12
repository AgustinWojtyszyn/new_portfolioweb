import { Landscape } from '@/components/landscape';
import { Profiles, Arrow } from '@/components/symbols';
import { Contact } from '@/components/contact';
import { Work } from '@/components/work';
import { serviceSlugs } from '@/content/seo-services';
import { type Language } from '@/lib/site';

const copy = {
  es: {
    role: 'Desarrollador Full Stack',
    intro:
      'Diseño y desarrollo sitios web, tiendas online y sistemas a medida para empresas y profesionales.',
    work: 'Ver proyectos',
    services: 'Servicios',
    offers: [
      [
        'Páginas web',
        'Desde la primera visita hasta la consulta o la compra. Diseño tu sitio y conecto tu catálogo con los medios de pago.',
      ],
      [
        'Aplicaciones a medida',
        'Pedidos, permisos, gestión documental y paneles de control que se adaptan a cómo trabaja tu equipo.',
      ],
      [
        'Automatizaciones',
        'Conecto sistemas, valido planillas y genero reportes para que tu equipo deje de cargar dos veces el mismo dato.',
      ],
    ],
    about: 'Sobre mí',
    headline: 'Soy Agustín. Trabajo desde San Juan, Argentina.',
    bio: 'Desde 2024 desarrollo y mantengo aplicaciones que se usan a diario. Una de ellas empezó con un pedido de almuerzo. Hoy ese mismo pedido organiza menús, etiquetas, entregas y reportes para distintas empresas.',
    process: 'Cómo trabajo',
    method:
      'Primero te pido que me muestres cómo resolvés el trabajo hoy. Con eso definimos el alcance y el presupuesto. Te muestro una primera versión, la probamos juntos en celular y computadora y me ocupo de publicarla. Después podemos seguir con soporte y mejoras.',
    tools: 'Herramientas',
  },
  en: {
    role: 'Full Stack Developer',
    intro:
      'I design and build websites, online stores and custom software for businesses and independent professionals.',
    work: 'View projects',
    services: 'Services',
    offers: [
      [
        'Websites',
        'From a first visit to an inquiry or purchase. I design your site and connect your catalog to payment providers.',
      ],
      [
        'Custom applications',
        'Orders, permissions, document management and dashboards that fit the way your team works.',
      ],
      [
        'Automation',
        'I connect systems, validate spreadsheets and generate reports so your team only enters data once.',
      ],
    ],
    about: 'About me',
    headline: 'I’m Agustín. I work from San Juan, Argentina.',
    bio: 'Since 2024 I’ve built and maintained applications people rely on every day. One started with a lunch order. Today that same order drives menus, labels, deliveries and reports across multiple companies.',
    process: 'My process',
    method:
      'First, you show me how you get the job done today. We agree on scope and budget. I share a working version, we test it together on phones and computers, and I handle the launch. I also offer ongoing support and improvements.',
    tools: 'Toolkit',
  },
};

export function Portfolio({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <main id="main">
      <Landscape lang={lang}>
        <div className="intro wrap">
          <p className="eyebrow">{t.role}</p>
          <h1 id="name">
            <span>Agustín </span>
            <span>
              Wojtyszyn<i>.</i>
            </span>
          </h1>
          <p className="lead">{t.intro}</p>
          <div className="actions">
            <a className="pill" href="#work">
              {t.work}
              <Arrow direction="down" />
            </a>
            <Profiles />
          </div>
        </div>
      </Landscape>
      <Work lang={lang} />
      <section className="wrap block offers" id="services">
        <h2>
          {t.services}
          <i>.</i>
        </h2>
        {serviceSlugs.map((slug, i) => (
          <article key={slug}>
            <a href={'/' + lang + '/servicios/' + slug}>
              <span className="micro">0{i + 1}</span>
              <h3>{t.offers[i][0]}</h3>
              <p>{t.offers[i][1]}</p>
              <Arrow />
            </a>
          </article>
        ))}
      </section>
      <section id="about" className="profile">
        <div className="wrap block bio">
          <div id="vision">
            <p className="eyebrow">{t.about}</p>
            <h2>{t.headline}</h2>
            <Profiles />
          </div>
          <div>
            <p>{t.bio}</p>
            <h3 id="process">{t.process}</h3>
            <p>{t.method}</p>
            <h3>{t.tools}</h3>
            <p>React, Next.js, TypeScript, Node.js, PostgreSQL, Supabase, Godot.</p>
          </div>
        </div>
      </section>
      <Contact lang={lang} />
    </main>
  );
}
