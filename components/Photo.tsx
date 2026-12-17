import type { ReactNode } from 'react';

type PhotoProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  brackets?: boolean;
  children?: ReactNode;
};

export default function Photo({ src, alt = '', className = '', brackets = false, children }: PhotoProps) {
  return (
    <div className={`ph ${brackets ? 'ph--brackets' : ''} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt={alt} loading="lazy" />}
      {children}
    </div>
  );
}
