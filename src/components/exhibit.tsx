'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import type { Language } from '@/lib/site';
import { Arrow } from './symbols';

const shots = {
  food: [
    ['food', 'Pedidos diarios', 'Daily orders'],
    ['food-m', 'Pedidos en móvil', 'Mobile orders'],
  ],
  sgi: [
    ['sgi', 'Lista de documentos', 'Document list'],
    ['sgi-m', 'Documentos en móvil', 'Mobile documents'],
  ],
  quality: [
    ['servifood-quality-charts', 'Indicadores', 'Quality metrics'],
    ['servifood-quality-analysis', 'Análisis', 'Analysis'],
    ['servifood-quality-management', 'Gestión', 'Management'],
    ['servifood-quality-documents', 'Documentos', 'Documents'],
  ],
  road: [
    ['photo', 'Ruta costera', 'Coastal road'],
    ['street', 'Al volante', 'On the road'],
    ['drive', 'Inicio', 'Title screen'],
  ],
};
type Props = { lang: Language };
function src(name: string) {
  return '/portfolio-evidence/' + name + '.webp';
}

export function Exhibit({ lang, kind }: Props & { kind: keyof typeof shots }) {
  const ref = useRef<HTMLDialogElement>(null);
  const strip = shots[kind];
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const [zoom, setZoom] = useState(false);
  const es = lang === 'es',
    label = es ? 1 : 2;
  const item = strip[index];
  const devices = strip.length === 2;
  const mobile = item[0].endsWith('-m');
  function shift(d: number) {
    setZoom(false);
    setIndex((i) => (i + strip.length + d) % strip.length);
  }
  const pagination = (inside: boolean) => (
    <div className="pager">
      <button aria-label={es ? 'Vista anterior' : 'Previous view'} onClick={() => shift(-1)}>
        <Arrow direction="left" />
      </button>
      <span className="micro" aria-live="polite">
        {inside && <span>{item[label]} · </span>}
        <span>
          {index + 1} / {strip.length}
        </span>
      </span>
      <button aria-label={es ? 'Vista siguiente' : 'Next view'} onClick={() => shift(1)}>
        <Arrow direction="right" />
      </button>
    </div>
  );
  return (
    <div className={'exhibit ' + kind}>
      <button
        className="stage"
        aria-haspopup="dialog"
        aria-label={(es ? 'Ampliar · ' : 'Enlarge · ') + (devices ? strip[0] : item)[label]}
        onClick={() => {
          if (devices) setIndex(window.matchMedia('(max-width:600px)').matches ? 1 : 0);
          setFull(true);
          ref.current?.showModal();
        }}
      >
        <Image
          className="screen"
          unoptimized
          src={src((devices ? strip[0] : item)[0])}
          alt=""
          width={1440}
          height={960}
        />
        {devices && (
          <Image className="handset" unoptimized src={src(strip[1][0])} width={425} height={820} alt="" />
        )}
        <span className="expand" aria-hidden="true">
          <svg
            width="19"
            height="19"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          >
            <path d="M3 8V3H8M12 3H17V8M17 12V17H12M8 17H3V12" />
          </svg>
        </span>
      </button>
      {!devices && pagination(false)}
      <dialog
        ref={ref}
        className="theatre viewer"
        aria-label={es ? 'Galería de capturas' : 'Screenshot gallery'}
        onClose={() => {
          setFull(false);
          setZoom(false);
        }}
        onKeyDown={(e) => {
          if (!zoom && e.key === 'ArrowRight') shift(1);
          if (!zoom && e.key === 'ArrowLeft') shift(-1);
        }}
      >
        <button className="leave" aria-label={es ? 'Cerrar' : 'Close'} onClick={() => ref.current?.close()}>
          ×
        </button>
        {pagination(true)}
        <div className="pan">
          {full && (
            <button
              className={zoom ? 'zoom' : ''}
              aria-label={es ? 'Tamaño original' : 'Original size'}
              aria-pressed={zoom}
              onClick={(e) => {
                if (!zoom) {
                  const box = e.currentTarget.getBoundingClientRect();
                  const x = e.detail ? (e.clientX - box.left) / box.width : 0.5;
                  const y = e.detail ? (e.clientY - box.top) / box.height : 0.5;
                  const pan = e.currentTarget.parentElement!;
                  requestAnimationFrame(() => {
                    pan.scrollLeft = pan.scrollWidth * x - pan.clientWidth / 2;
                    pan.scrollTop = pan.scrollHeight * y - pan.clientHeight / 2;
                  });
                }
                setZoom(!zoom);
              }}
            >
              <Image
                unoptimized
                width={mobile ? 425 : 1440}
                height={mobile ? 820 : 960}
                src={src(item[0])}
                alt={item[label]}
              />
            </button>
          )}
        </div>
      </dialog>
    </div>
  );
}

export function Dispatch({ lang }: Props) {
  const es = lang === 'es';
  const jobs = es
    ? ['Cámara de frío', 'Vehículo de reparto', 'Extractor de cocina']
    : ['Cold storage', 'Delivery van', 'Kitchen extractor'];
  const [done, update] = useState([false, true, false]);
  const n = done.filter(Boolean).length;
  return (
    <div className="dispatch">
      <div className="slip">
        <div className="micro">
          {es ? 'Parte de trabajo' : 'Work orders'}{' '}
          <span aria-live="polite">
            {n}/3 {es ? 'listos' : 'done'}
          </span>
        </div>
        <div className="progress">
          <div style={{ width: (100 * n) / 3 + '%' }} />
        </div>
        {jobs.map((name, i) => (
          <button
            key={name}
            aria-pressed={done[i]}
            onClick={() => update((prev) => prev.map((v, j) => (i === j ? !v : v)))}
          >
            <span className="micro">0{i + 1}</span>
            {name}
            <span aria-hidden="true">{done[i] ? '✓' : '+'}</span>
          </button>
        ))}
        <small>
          {es
            ? 'Simulación · Toca una tarea para cambiar su estado.'
            : 'Simulation · Tap a job to change its status.'}
        </small>
      </div>
    </div>
  );
}

export function Workflow({ lang, order }: Props & { order: boolean }) {
  const es = lang === 'es';
  const [value, setValue] = useState(0);
  const states = es ? ['Borrador', 'En proceso', 'Aprobado'] : ['Draft', 'In review', 'Approved'];
  const actions = es
    ? ['Enviar a revisión', 'Aprobar', 'Nueva versión']
    : ['Send for review', 'Approve', 'New version'];
  const step = value % 3;
  return (
    <div className="workflow">
      <p className="eyebrow">{es ? 'Simulación interactiva' : 'Interactive simulation'}</p>
      {order ? (
        <>
          <h2>{es ? 'Un cambio en el menú' : 'A change to the menu'}</h2>
          <p>
            {es
              ? 'Cambia la cantidad de menús vegetarianos y comprueba qué recibe el equipo de distribución.'
              : 'Change the vegetarian meal count to see what reaches the delivery team.'}
          </p>
          <div className="adjust">
            <button
              onClick={() => setValue((v) => v - 1)}
              disabled={value === -4}
              aria-label={es ? 'Quitar menú' : 'Remove meal'}
            >
              −
            </button>
            <strong>{4 + value}</strong>
            <button
              onClick={() => setValue((v) => v + 1)}
              disabled={value === 16}
              aria-label={es ? 'Sumar menú' : 'Add meal'}
            >
              +
            </button>
          </div>
          <output>
            {es ? 'Etiquetas vegetarianas' : 'Vegetarian labels'} × {4 + value} ·{' '}
            {es ? 'Remito' : 'Delivery note'} → 20 + {4 + value} = {24 + value}
          </output>
        </>
      ) : (
        <>
          <h2>{es ? 'Control de versiones' : 'Version control'}</h2>
          <p>
            {es
              ? 'Recorre el circuito de aprobación de un procedimiento. Cada nueva versión vuelve a empezar como borrador.'
              : 'Follow a procedure through approval. Each revision starts again as a draft.'}
          </p>
          <output>{'PR-01 · V' + (1 + Math.floor(value / 3)) + ' / ' + states[step]}</output>
          <button className="pill" onClick={() => setValue((v) => v + 1)}>
            {actions[step]} <Arrow direction="right" />
          </button>
        </>
      )}
    </div>
  );
}
