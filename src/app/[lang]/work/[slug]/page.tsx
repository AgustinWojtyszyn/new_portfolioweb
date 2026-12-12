import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/content/projects';
import { isLanguage, projectName } from '@/lib/site';
import { Print } from '@/components/work';
import { Arrow } from '@/components/symbols';
import { Contact } from '@/components/contact';
import Image from 'next/image';
import '@/app/studio-detail.css';

type Params = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p || !isLanguage(lang)) notFound();
  const name = projectName(p.slug, p.name);
  return {
    title: name,
    description: p[lang].summary,
    robots: { index: false, follow: false },
    alternates: {
      canonical: '/' + lang + '/work/' + slug,
      languages: { es: '/es/work/' + slug, en: '/en/work/' + slug },
    },
    openGraph: {
      title: name + ' — Agustín Wojtyszyn',
      description: p[lang].summary,
      url: '/' + lang + '/work/' + slug,
      images: [{ url: '/share.jpg', width: 1200, height: 630 }],
    },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { lang, slug } = await params;
  const item = projects.find((p) => p.slug === slug);
  if (!item || !isLanguage(lang)) notFound();
  const es = lang === 'es';
  const t = item[lang];
  const chapters = [
    [es ? 'El desafío' : 'Challenge', t.context],
    [es ? 'Qué desarrollé' : 'What I built', t.system],
    [es ? 'Resultado' : 'Outcome', t.impact],
  ];
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <main id="main" className="case">
      <header className="wrap case-head">
        <div>
          <a className="back" href={'/' + lang + '#work'}>
            <Arrow direction="left" />
            {es ? 'Volver a proyectos' : 'Back to projects'}
          </a>
          <p className="eyebrow">{t.category}</p>
          <h1>
            {projectName(slug, item.name)}
            <i>.</i>
          </h1>
          <p className="detail-lead">{t.summary}</p>
        </div>
        <Print slug={slug} />
      </header>
      <article className="wrap story">
        {chapters.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        {slug === 'servifood-analytics' && (
          <figure>
            <Image
              unoptimized
              width={1200}
              height={800}
              src="/portfolio-evidence/servifood-quality-charts.webp"
              alt={
                es
                  ? 'Panel con gráficos de desvíos por área y categoría'
                  : 'Dashboard showing deviations by area and category'
              }
            />
            <figcaption className="micro">
              {es ? 'Captura de la aplicación' : 'Application screenshot'} / ServiFood Analytics
            </figcaption>
          </figure>
        )}
        <details>
          <summary>{es ? 'Detalles técnicos' : 'Technical details'}</summary>
          <p>{t.engineering}</p>
          <ul>
            {item.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          {t.decisions.map(([label, body]) => (
            <div key={label}>
              <h3>{label}</h3>
              <p>{body}</p>
            </div>
          ))}
        </details>
        <a className="next" href={'/' + lang + '/work/' + next.slug}>
          <small className="micro">{es ? 'Siguiente proyecto' : 'Next project'}</small>
          <span>{projectName(next.slug, next.name)}</span>
          <Arrow direction="right" />
        </a>
      </article>
      <Contact lang={lang} />
    </main>
  );
}
