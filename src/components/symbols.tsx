import { identity } from '@/lib/site';

export function Arrow({ direction = 'out' }: { direction?: 'out' | 'down' | 'up' | 'left' | 'right' }) {
  return (
    <svg
      className={'arrow ' + direction}
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M3 12h17m-7.5-7.5L20 12l-7.5 7.5" />
    </svg>
  );
}

export function Mark() {
  return (
    <svg className="mark" aria-hidden="true" width="77" height="36" viewBox="0 0 86 36">
      <path
        fill="currentColor"
        d="M0 34 16 2h10l12 32H28L20.8 13 10 34Zm30-32h10l6 19 7-19h8l5 19 8-19h10L70 34h-9l-5-17-6 17H41Z"
      />
      <circle fill="var(--red)" cx="80" cy="30" r="4.5" />
    </svg>
  );
}

export function Profiles() {
  return (
    <div className="profiles">
      <a aria-label="GitHub" href={identity.github} rel="noreferrer" target="_blank">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .8a11.5 11.5 0 0 0-3.63 22.41c.58.1.78-.24.78-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.35.95.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11.2 11.2 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.64 1.58.24 2.75.12 3.04.74.8 1.19 1.83 1.19 3.08 0 4.42-2.69 5.4-5.26 5.69.42.36.79 1.06.79 2.14v3.14c0 .31.2.66.79.55A11.5 11.5 0 0 0 12 .8Z" />
        </svg>
      </a>
      <a aria-label="LinkedIn" href={identity.linkedin} rel="noreferrer" target="_blank">
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.6 8.2h3.1v10.2H4.6Zm1.55-5.1a1.84 1.84 0 1 0 0 3.68 1.84 1.84 0 0 0 0-3.68ZM10 9.2h3v1.4c.48-.88 1.52-1.68 3.1-1.68 3.3 0 3.9 2.1 3.9 4.84v5.64h-3.16v-5c0-1.2-.02-2.76-1.7-2.76-1.72 0-1.98 1.32-1.98 2.68v5.08H10Z"
          />
        </svg>
      </a>
    </div>
  );
}
