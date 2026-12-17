'use client';
import { useState } from 'react';
import Photo from './Photo';
import Head from './Head';
import { GALLERY, GALLERY_FILTERS } from '../lib/data';

export default function Gallery() {
  const [f, setF] = useState<string>('Все');
  const items = GALLERY.filter((g) => f === 'Все' || g.cat === f);
  return (
    <section className="section" id="gallery">
      <div className="container">
        <Head label="Галерея" title="Моменты клуба">
          <div className="tabs" role="tablist">
            {GALLERY_FILTERS.map((x) => (
              <button key={x} role="tab" aria-selected={f === x} className={`tab ${f === x ? 'is-active' : ''}`} onClick={() => setF(x)}>{x}</button>
            ))}
          </div>
        </Head>
        <div className={`gallery ${f === 'Все' ? 'gallery--bento' : ''}`}>
          {items.map((g, i) => (
            <Photo key={`${g.cat}-${i}`} src={g.photo} alt={g.cat} className="gallery__item">
              <span className="pill pill--dark">{g.cat}</span>
            </Photo>
          ))}
          {items.length === 0 && <p className="muted">В этой категории пока нет фото.</p>}
        </div>
      </div>
    </section>
  );
}
