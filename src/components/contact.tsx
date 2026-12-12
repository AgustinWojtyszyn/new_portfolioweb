'use client';

import { useState } from 'react';
import { identity, type Language } from '@/lib/site';
import { Arrow, Mark } from './symbols';

export function Contact({ lang }: { lang: Language }) {
  const es = lang === 'es';
  const [status, set] = useState('');
  const subject = es ? 'Consulta por un proyecto' : 'Project inquiry';
  async function copy() {
    try {
      await navigator.clipboard.writeText(identity.email);
      set(es ? 'Correo copiado' : 'Email copied');
    } catch {
      set(es ? 'Selecciona el correo para copiarlo' : 'Select the email address to copy it');
    }
  }
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <p className="eyebrow">{es ? '¿Tienes un proyecto en mente?' : 'Have a project in mind?'}</p>
        <h2>
          <a href={'mailto:' + identity.email + '?subject=' + encodeURIComponent(subject)}>
            {es ? 'Hablemos' : 'Let’s talk'}
            <Arrow />
          </a>
        </h2>
        <div className="mail">
          <a href={'mailto:' + identity.email}>{identity.email}</a>
          <button onClick={copy} aria-label={es ? 'Copiar correo' : 'Copy email'}>
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="13" rx="2" />
              <path d="M5 16H3V3H15V5" />
            </svg>
          </button>
        </div>
        <p className="feedback" role="status">
          {status}
        </p>
        <div className="colophon">
          <Mark />
          <small>© {new Date().getFullYear()} Agustín Wojtyszyn</small>
          <a href={identity.github}>GitHub</a>
          <a href={identity.linkedin}>LinkedIn</a>
          <a href={'/' + lang + '/privacidad'}>{es ? 'Privacidad' : 'Privacy'}</a>
          <a href="#top" aria-label={es ? 'Volver arriba' : 'Back to top'}>
            <Arrow direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
