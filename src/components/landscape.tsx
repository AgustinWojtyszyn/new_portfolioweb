'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Language } from '@/lib/site';
import { Arrow } from './symbols';

const scenes = [
  { id: 'andes', es: 'Los Andes', en: 'The Andes' },
  { id: 'valle', es: 'Ischigualasto', en: 'Ischigualasto' },
  { id: 'agua', es: 'Cuesta del Viento', en: 'Cuesta del Viento' },
];

const timeFormat = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/San_Juan',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(timeFormat.format(new Date()));
    const frame = requestAnimationFrame(update);
    const timer = setInterval(update, 10000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, []);
  return (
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
        San Juan<span>, Argentina</span>
        <abbr>, AR</abbr>
      </span>
      <time>{time || 'UTC−3'}</time>
    </div>
  );
}

function Condors() {
  return (
    <svg className="condors" viewBox="0 0 255 145" fill="currentColor">
      <defs>
        <path id="wing" d="M0 0q11-2 19 4l4-1Q31-4 47-1l-5 1 3 1Q33 0 25 7l1 3-6-1 1-2Q10 1 2 2l3-1Z" />
      </defs>
      <use href="#wing" transform="translate(8 85) rotate(-13) scale(.78)" />
      <use href="#wing" transform="translate(70 110) rotate(7) scale(.42)" />
      <use href="#wing" transform="translate(90 41) rotate(-7) scale(.95)" />
      <use href="#wing" transform="translate(160 68) rotate(16) scale(.57)" />
      <use href="#wing" transform="translate(187 14) rotate(-18) scale(.44)" />
    </svg>
  );
}

export function Landscape({ lang, children }: { lang: Language; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [requested, request] = useState(0);
  const [failed, setFailed] = useState(false);
  const origin = useRef<number | null>(null);
  const field = useRef<HTMLDivElement>(null);
  const es = lang === 'es';
  function step(delta: number) {
    setFailed(false);
    request((i) => (i + delta + scenes.length) % scenes.length);
  }
  return (
    <section
      className="hero"
      id="experience"
      aria-labelledby="name"
      onPointerMove={(e) => {
        if (
          e.pointerType !== 'mouse' ||
          !field.current ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          return;
        const x = e.clientX / window.innerWidth - 0.5,
          y = e.clientY / window.innerHeight - 0.5;
        field.current.style.transform = 'translate(' + x * 26 + 'px,' + y * 20 + 'px)';
      }}
    >
      <div className="vista">
        {children}
        <div
          className={'scene ' + scenes[index].id}
          aria-hidden="true"
          onTouchStart={(e) => {
            origin.current = e.touches.length === 1 ? e.touches[0].clientX : null;
          }}
          onTouchCancel={() => {
            origin.current = null;
          }}
          onTouchEnd={(e) => {
            if (origin.current === null) return;
            const dx = e.changedTouches[0].clientX - origin.current;
            if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
            origin.current = null;
          }}
        >
          <div className="sky" ref={field}>
            <div className="sun" />
            <Condors />
          </div>
          {scenes.map(
            ({ id }, i) =>
              (i === requested || i === index) && (
                <picture key={id} className={i === index ? 'print current' : 'print'}>
                  <source media="(max-width: 600px)" srcSet={'/prints/' + id + '-sm.webp'} />
                  {/* Separate, pre-encoded alpha plates for phone and desktop. */}
                  <img
                    src={'/prints/' + id + '.webp'}
                    alt=""
                    width="1536"
                    height="1024"
                    fetchPriority="high"
                    onLoad={() => {
                      if (i === requested) setIndex(i);
                    }}
                    onError={() => {
                      request(index);
                      setFailed(true);
                    }}
                  />
                </picture>
              ),
          )}
        </div>
      </div>
      <div className="rail wrap">
        <LocalTime />
        <div
          className="plates"
          role="group"
          aria-label={es ? 'Paisajes de San Juan' : 'San Juan landscapes'}
        >
          <span aria-live="polite" aria-atomic="true">
            {failed ? (es ? 'Error al cargar' : 'Load error') : scenes[index][lang]}
          </span>
          <span className="count" aria-hidden="true">
            0{index + 1} <i /> 03
          </span>
          <button onClick={() => step(-1)} aria-label={es ? 'Paisaje anterior' : 'Previous landscape'}>
            <Arrow direction="left" />
          </button>
          <button onClick={() => step(1)} aria-label={es ? 'Paisaje siguiente' : 'Next landscape'}>
            <Arrow direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
