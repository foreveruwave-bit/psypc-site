type LogoProps = { href?: string; tagline?: boolean; className?: string };

export default function Logo({ href, tagline = true, className = '' }: LogoProps) {
  const inner = (
    <>
      <svg className="logo__mark" viewBox="0 0 120 120" fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="logo__cup" d="M26 30 V58 A34 34 0 0 0 94 58 V30" />
        <path className="logo__stem" d="M60 12 V106" />
      </svg>
      <span className="logo__text">
        <span className="logo__word">Psy<b>PC</b></span>
        {tagline && <span className="logo__tag">ESPORTS CLUB</span>}
      </span>
    </>
  );
  return href ? (
    <a className={`logo ${className}`} href={href} aria-label="PsyPC — на главную">{inner}</a>
  ) : (
    <span className={`logo ${className}`}>{inner}</span>
  );
}
