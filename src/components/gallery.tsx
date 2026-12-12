'use client';

import { useRef, useState, type ReactNode } from 'react';
import type { Language } from '@/lib/site';
import { Arrow } from './symbols';

const scenes = [
  {
    id: 'orbit',
    es: 'Órbita',
    en: 'Orbit',
    alt: ['Astronauta en suspensión', 'Astronaut floating in space'],
  },
  {
    id: 'deep',
    es: 'Inmersión',
    en: 'Immersion',
    alt: ['Ballena plateada en vuelo', 'Silver whale in flight'],
  },
  {
    id: 'focus',
    es: 'Enfoque',
    en: 'Focus',
    alt: ['Cámara con el objetivo desarmado en el aire', 'Camera with a floating exploded lens'],
  },
];

export function Gallery({ lang, children }: { lang: Language; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [target, request] = useState(0);
  const [failed, setFailed] = useState(false);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const es = lang === 'es';
  const active = scenes[index];
  function step(delta: number) {
    setFailed(false);
    request((i) => (i + delta + scenes.length) % scenes.length);
  }
  return (
    <section className="hero" id="experience" aria-labelledby="name">
      <div className="vista wrap">
        {children}
        <div
          className={'scene ' + active.id}
          role="group"
          aria-label={es ? 'Galería interactiva' : 'Interactive gallery'}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
              return;
            const el = e.currentTarget,
              rect = el.getBoundingClientRect();
            el.style.setProperty('--x', String((e.clientX - rect.left) / rect.width - 0.5));
            el.style.setProperty('--y', String((e.clientY - rect.top) / rect.height - 0.5));
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty('--x');
            e.currentTarget.style.removeProperty('--y');
          }}
          onTouchStart={(e) => {
            origin.current =
              e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
          }}
          onTouchCancel={() => {
            origin.current = null;
          }}
          onTouchEnd={(e) => {
            if (!origin.current) return;
            const dx = e.changedTouches[0].clientX - origin.current.x,
              dy = e.changedTouches[0].clientY - origin.current.y;
            if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.4)) step(dx < 0 ? 1 : -1);
            origin.current = null;
          }}
        >
          <div className="field" aria-hidden="true">
            <div className="disc" />
            <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" className="coordinates">
              <g strokeWidth=".8" opacity=".56">
                <ellipse cx="300" cy="300" rx="343" ry="129" transform="rotate(-34 300 300)" />
                <circle cx="300" cy="300" r="267" strokeDasharray="1 6" />
              </g>
              <path d="M40 130h16m-8-8v16m467 318h16m-8-8v16M266 571h12m-6-6v12" strokeWidth="1.4" />
              <circle cx="520" cy="68" r="4" fill="currentColor" />
              <circle cx="80" cy="532" r="4" fill="currentColor" />
            </svg>
            <span className="moon" />
          </div>
          {scenes.map(
            ({ id, alt }, i) =>
              (i === target || i === index) && (
                <picture key={id} className={i === index ? 'print current' : 'print'}>
                  <source media="(max-width: 700px)" srcSet={'/kinetic/' + id + '-sm.webp'} />
                  <img
                    src={'/kinetic/' + id + '.webp'}
                    alt={i === index ? alt[es ? 0 : 1] : ''}
                    width="1240"
                    height="1240"
                    draggable={false}
                    fetchPriority="high"
                    onLoad={() => {
                      if (i === target) setIndex(i);
                    }}
                    onError={() => {
                      request(index);
                      setFailed(true);
                    }}
                  />
                </picture>
              ),
          )}
          <div className="satellite" aria-hidden="true" />
        </div>
      </div>
      <div className="rail wrap">
        <div className="location">
          <svg
            aria-hidden="true"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.45"
          >
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4.5" ry="10" />
            <path d="M2 12h20M4 6.5q8 2 16 0M4 17.5q8-2 16 0" />
          </svg>
          <span>
            {es ? 'Remoto' : 'Remote'}
            <span>{es ? ' / Todo el mundo' : ' / Worldwide'}</span>
          </span>
        </div>
        <div
          className="plates"
          role="group"
          aria-label={es ? 'Cambiar escena' : 'Change scene'}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1);
            if (e.key === 'ArrowLeft') step(-1);
          }}
        >
          <span aria-live="polite" aria-atomic="true">
            {failed ? (es ? 'Error al cargar' : 'Load error') : active[lang]}
          </span>
          <span className="count" aria-hidden="true">
            0{index + 1}{' '}
            <i>
              <b style={{ transform: 'translateX(' + index * 100 + '%)' }} />
            </i>{' '}
            03
          </span>
          <button onClick={() => step(-1)} aria-label={es ? 'Escena anterior' : 'Previous scene'}>
            <Arrow direction="left" />
          </button>
          <button onClick={() => step(1)} aria-label={es ? 'Escena siguiente' : 'Next scene'}>
            <Arrow direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
