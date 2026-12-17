'use client';
import { useState } from 'react';
import { SUPPORT } from '../lib/data';

const fmt = (n: number) => n.toLocaleString('ru-RU') + ' ₽';

export default function Donations() {
  const [sel, setSel] = useState<number | 'custom'>(500);
  const pct = Math.round((SUPPORT.collected / SUPPORT.goal) * 100);
  return (
    <div className="card support__card">
      <h3>Поддержать клуб</h3>
      <p>Пожертвования идут на развитие академии, участие в турнирах и обновление тренировочной базы.</p>
      <div className="amounts">
        {SUPPORT.amounts.map((a) => (
          <button key={a} className={`pill pill--btn ${sel === a ? 'is-active' : ''}`} onClick={() => setSel(a)}>{fmt(a)}</button>
        ))}
        <button className={`pill pill--btn ${sel === 'custom' ? 'is-active' : ''}`} onClick={() => setSel('custom')}>Своя сумма</button>
      </div>
      <div className="progress__label"><b>Собрано {fmt(SUPPORT.collected)}</b><span>Цель {fmt(SUPPORT.goal)}</span></div>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pct}%` }} /></div>
      <a href="#support" className="btn btn--primary">Пожертвовать</a>
    </div>
  );
}
