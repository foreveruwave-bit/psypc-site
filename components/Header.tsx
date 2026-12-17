'use client';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { NAV, CONTACT } from '../lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  return (
    <>
      <div className="announce">
        <div className="container announce__row">
          <span className="announce__left"><i className="dot dot--orange" />Скоро открытие · 3 часа игры в подарок по пригласительной карте</span>
          <span className="announce__right">Telegram {CONTACT.telegram} · {CONTACT.phone}</span>
        </div>
      </div>
      <header className="header">
        <div className="container header__row">
          <Logo href="#home" />
          <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Основное меню">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <a href="#contacts" className="btn btn--primary nav__cta" onClick={() => setOpen(false)}>Забронировать</a>
          </nav>
          <a href="#contacts" className="btn btn--primary header__cta">Забронировать</a>
          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Открыть меню" aria-expanded={open}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
