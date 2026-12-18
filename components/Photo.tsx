import type { ReactNode } from 'react';

const BASE_PATH = '/psypc-site';

type PhotoProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  brackets?: boolean;
  children?: ReactNode;
};

export default function Photo({ src, alt = '', className = '', brackets = false, children }: PhotoProps) {
  const resolvedSrc = src ? `${BASE_PATH}${src.startsWith('/') ? src : `/${src}`}` : null;

  return (
    <div className={`ph ${brackets ? 'ph--brackets' : ''} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {resolvedSrc && <img src={resolvedSrc} alt={alt} loading="lazy" />}
      {children}
    </div>
  );
}
