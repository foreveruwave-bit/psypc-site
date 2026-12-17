'use client';
import { useState } from 'react';
import Head from './Head';
import { EVENTS, STATUS_LABEL, TRAINING, RESULTS } from '../lib/data';

type TabId = 'all' | 'soon' | 'done';

const TABS: { id: TabId; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'soon', label: 'Ближайшие' },
  { id: 'done', label: 'Результаты' },
];

export default function Events() {
  const [tab, setTab] = useState<TabId>('all');
  const list = EVENTS.filter((e) => (tab === 'all' ? true : tab === 'soon' ? e.status !== 'done' : e.status === 'done'));

  return (
    <section className="section section--alt" id="events">
      <div className="container">
        <Head label="События и турниры" title="Расписание и результаты">
          <div className="tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} className={`tab ${tab === t.id ? 'is-active' : ''}`} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </Head>

        <div className="events__grid">
          <div className="card etable">
            <div className="etable__row etable__row--head">
              <span>Дата</span><span>Турнир</span><span>Дисциплина</span><span>Статус</span><span>Результат</span>
            </div>
            {list.map((e) => (
              <div className="etable__row" key={e.name}>
                <span className="etable__date">{e.date}</span>
                <span className="etable__name">{e.name}</span>
                <span className="etable__game">{e.game}</span>
                <span className="etable__status">
                  <span className={`pill pill--${e.status}`}>{e.status === 'live' && <i className="dot dot--orange" />}{STATUS_LABEL[e.status]}</span>
                </span>
                <span className="etable__result">{e.result}</span>
              </div>
            ))}
          </div>

          <aside className="card training">
            <h3>Расписание тренировок</h3>
            <p>Открытые тренировки по субботам. Здесь можно разместить актуальное расписание.</p>
            <ul>
              {TRAINING.map(([d, g, t]) => (
                <li key={d}><b>{d}</b><span>{g}</span><em>{t}</em></li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="results">
          {RESULTS.map((r) => (
            <article className="card result" key={r.event}>
              <span className="result__event">{r.event}</span>
              <strong className="result__score">{r.score}</strong>
              <span className="result__match">{r.match}</span>
              <span className="pill pill--light"><i className={`dot ${r.win ? '' : 'dot--orange'}`} />{r.win ? 'Победа' : 'Поражение'}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
