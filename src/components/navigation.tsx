'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Language } from '@/lib/site';
import { Mark, Arrow } from './symbols';

export function Navigation({ lang }: { lang: Language }) {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const es = lang === 'es';
  const links = [
    ['work', es ? 'Proyectos' : 'Projects'],
    ['games', es ? 'Juegos' : 'Games'],
    ['services', es ? 'Servicios' : 'Services'],
    ['about', es ? 'Sobre mí' : 'About'],
  ];
  function close() {
    if (menu.current) menu.current.open = false;
  }
  function items() {
    return links.map(([id, label]) => (
      <a key={id} href={'/' + lang + '#' + id} onClick={close}>
        {label}
      </a>
    ));
  }
  return (
    <>
      <a className="skip-link" href="#main">
        {es ? 'Ir al contenido principal' : 'Skip to main content'}
      </a>
      <header
        className="mast wrap"
        id="top"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && menu.current?.open) {
            close();
            menu.current.querySelector('summary')?.focus();
          }
        }}
      >
        <Link
          prefetch={false}
          className="logo"
          href={'/' + lang}
          aria-label={'Agustín Wojtyszyn — ' + (es ? 'Inicio' : 'Home')}
          onClick={close}
        >
          <Mark />
        </Link>
        <nav aria-label={es ? 'Navegación principal' : 'Main navigation'}>{items()}</nav>
        <div className="tools">
          <div className="langs">
            {(['es', 'en'] as const).map((l) => (
              <Link
                prefetch={false}
                key={l}
                lang={l}
                hrefLang={l}
                aria-current={l === lang ? 'page' : undefined}
                href={path.replace(/^\/(es|en)/, '/' + l)}
                onClick={close}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
          <a className="talk pill" href={'/' + lang + '#contact'} onClick={close}>
            {es ? 'Hablemos' : 'Let’s talk'}
            <Arrow />
          </a>
          <details
            className="menu"
            ref={menu}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) close();
            }}
          >
            <summary aria-label={es ? 'Menú' : 'Menu'}>
              <i />
              <i />
            </summary>
            <nav aria-label={es ? 'Navegación móvil' : 'Mobile navigation'}>
              {items()}
              <a href={'/' + lang + '#process'} onClick={close}>
                {es ? 'Cómo trabajo' : 'Process'}
              </a>
              <a href={'/' + lang + '#contact'} onClick={close}>
                {es ? 'Contacto' : 'Contact'}
              </a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
