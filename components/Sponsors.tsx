import Photo from './Photo';
import Head from './Head';
import { SPONSORS_MAIN, SPONSORS, ADS, type Sponsor } from '../lib/data';

function Slot({ s }: { s: Sponsor }) {
  const src = s.logo ? `/psypc-site${s.logo.startsWith('/') ? s.logo : `/${s.logo}`}` : null;

  return (
    <div className="slot" title={s.name}>
      {src && <img src={src} alt={s.name} />}
    </div>
  );
}

export default function Sponsors() {
  return (
    <section className="section" id="sponsors">
      <div className="container">
        <Head label="Спонсоры и партнёры" title="Нас поддерживают"><a href="#contacts" className="link-arrow">Стать партнёром</a></Head>
        <h3 className="mini-title">Генеральные партнёры</h3>
        <div className="slots slots--main">{SPONSORS_MAIN.map((s) => <Slot key={s.name} s={s} />)}</div>
        <h3 className="mini-title">Партнёры</h3>
        <div className="slots slots--small">{SPONSORS.map((s) => <Slot key={s.name} s={s} />)}</div>

        <h3 className="mini-title">Реклама товаров и услуг клуба</h3>
        <div className="ads">
          {ADS.map((a) => (
            <article className="card ad" key={a.title}>
              <div className="ad__text">
                <span className="pill pill--light pill--caps">Реклама</span>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
                <a href={a.href} className="link-arrow">{a.cta}</a>
              </div>
              <Photo src={a.photo} alt={a.title} className="ad__photo" />
            </article>
          ))}
        </div>
        <div className="slot slot--wide" aria-label="Рекламное место — под баннер партнёра" />
      </div>
    </section>
  );
}
