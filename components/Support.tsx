import Head from './Head';
import Donations from './Donations';
import { SUPPORT } from '../lib/data';

export default function Support() {
  return (
    <section className="section" id="support">
      <div className="container">
        <Head label="Поддержка" title="Поддержка и пожертвования" />
        <div className="support__grid">
          <div className="card support__card">
            <h3>Техническая поддержка</h3>
            <p>Проблемы с бронированием, оплатой или доступом к трансляциям? Наша команда поможет разобраться.</p>
            <ul className="support__list">
              {SUPPORT.items.map(([k, v]) => (<li key={k}><b>{k}</b><span>{v}</span></li>))}
            </ul>
            <a href="#contacts" className="btn btn--ghost">Написать в поддержку</a>
          </div>
          <Donations />
        </div>
      </div>
    </section>
  );
}
