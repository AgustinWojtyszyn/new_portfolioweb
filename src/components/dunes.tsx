'use client';
import { useRef, useState, useEffect } from 'react';
import type { Language } from '@/lib/site';
import type { createRun } from './dunes-engine';
import Image from 'next/image';

type State = 'loading' | 'ready' | 'playing' | 'paused' | 'done' | 'error';
function Course({ es }: { es: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const game = useRef<ReturnType<typeof createRun> | null>(null);
  const [state, setState] = useState<State>('loading');
  const [round, setRound] = useState(0);
  const [score, setScore] = useState({ m: 0, n: 0, total: 12 });
  useEffect(() => {
    let closed = false;
    import('./dunes-engine')
      .then(({ createRun }) => {
        if (closed || !canvas.current) return;
        game.current = createRun(canvas.current, (m, n, total, done) => {
          setScore({ m, n, total });
          if (done) setState('done');
        });
        setState(round ? 'playing' : 'ready');
        if (round) {
          canvas.current.focus({ preventScroll: true });
          game.current.start();
        }
      })
      .catch(() => {
        if (!closed) setState('error');
      });
    return () => {
      closed = true;
      game.current?.destroy();
      game.current = null;
    };
  }, [round]);
  useEffect(() => {
    if (state !== 'playing') {
      if (state !== 'loading') control.current?.focus({ preventScroll: true });
      return;
    }
    function pause() {
      game.current?.pause();
      setState('paused');
    }
    function key(e: KeyboardEvent) {
      if (e.code === 'KeyP') pause();
      if (e.code === 'ArrowUp' || (e.code === 'Space' && document.activeElement === canvas.current)) {
        e.preventDefault();
        if (!e.repeat) game.current?.jump();
      }
    }
    document.addEventListener('keydown', key);
    document.addEventListener('visibilitychange', pause);
    window.addEventListener('blur', pause);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', pause);
      window.removeEventListener('blur', pause);
    };
  }, [state]);
  const playing = state === 'playing';
  const hint = es
    ? 'Toca la pantalla o pulsa espacio para saltar y recoger luces.'
    : 'Tap the screen or press space to jump and collect lights.';
  function toggle() {
    if (playing) {
      game.current?.pause();
      setState('paused');
    } else if (state === 'done' || state === 'error') {
      setState('loading');
      setRound((r) => r + 1);
    } else {
      canvas.current?.focus({ preventScroll: true });
      game.current?.start();
      setState('playing');
    }
  }
  const action = {
    loading: es ? 'Cargando…' : 'Loading…',
    ready: es ? 'Empezar' : 'Start',
    playing: es ? 'Pausa' : 'Pause',
    paused: es ? 'Continuar' : 'Resume',
    done: es ? 'Otra partida' : 'Play again',
    error: es ? 'Reintentar' : 'Retry',
  }[state];
  return (
    <>
      <canvas
        ref={canvas}
        role="button"
        aria-label={es ? 'Saltar' : 'Jump'}
        tabIndex={playing ? 0 : -1}
        onKeyDown={(e) => {
          if (playing && e.key === 'Enter' && !e.repeat) game.current?.jump();
        }}
        onPointerDown={() => {
          if (playing) game.current?.jump();
        }}
        onClick={(e) => {
          if (playing && e.detail === 0) game.current?.jump();
        }}
      />
      <div className="hud micro">
        <span>{score.m} m</span>
        <span>
          ● {score.n} / {score.total}
        </span>
        {playing && <button onClick={toggle}>{action}</button>}
      </div>
      {!playing && (
        <div className="brief" aria-live="polite">
          <strong>
            {state === 'done'
              ? es
                ? '¡Meta!'
                : 'Finish!'
              : state === 'paused'
                ? es
                  ? 'En pausa'
                  : 'Paused'
                : 'Somewhere in the Dunes'}
          </strong>
          <p>
            {state === 'done'
              ? '300 m · ' + score.n + ' / ' + score.total + (es ? ' luces' : ' lights')
              : state === 'error'
                ? es
                  ? 'No se pudo cargar el juego.'
                  : 'Unable to load the game.'
                : hint}
          </p>
          <button className="pill" ref={control} onClick={toggle} disabled={state === 'loading'}>
            {action}
          </button>
        </div>
      )}
    </>
  );
}
export function Dunes({ lang }: { lang: Language }) {
  const es = lang === 'es';
  const modal = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="game-poster"
        aria-haspopup="dialog"
        onClick={() => {
          modal.current?.showModal();
          setOpen(true);
        }}
      >
        <Image unoptimized width={1440} height={960} src="/portfolio-evidence/dunes.webp" alt="" />
        <span className="pill">
          <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
            <path d="M1 1L13 8L1 15Z" />
          </svg>
          {es ? 'Jugar demo' : 'Play demo'}
        </span>
      </button>
      <dialog
        className="theatre arcade"
        ref={modal}
        aria-label="Somewhere in the Dunes"
        onClose={() => setOpen(false)}
      >
        <button
          className="leave"
          aria-label={es ? 'Cerrar' : 'Close'}
          onClick={() => modal.current?.close()}
        >
          ×
        </button>
        {open && <Course es={es} />}
      </dialog>
    </>
  );
}
