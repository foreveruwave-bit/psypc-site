import type { ReactNode } from 'react';

export default function Head({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow"><i className="dot" />{label}</span>
        <h2 className="section-title">{title}</h2>
      </div>
      {children}
    </div>
  );
}
