import Photo from './Photo';
import { HERO } from '../lib/data';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__grid">
        <div className="hero__text">
          <span className="pill pill--light"><i className="dot dot--orange" />Открытие скоро · 3 часа игры в подарок</span>
          <h1 className="hero__title">Играй всерьёз.<br />В клубе PsyPC.</h1>
          <p className="hero__lead">
            Мощные ПК, VR-зона и PS5 в одном месте. Тренируйся с командой, участвуй в турнирах и приходи за подарком на открытие.
          </p>
          <div className="btn-row">
            <a href="#contacts" className="btn btn--primary">Забронировать место</a>
            <a href="#promo" className="btn btn--ghost">Получить карту</a>
          </div>
          <dl className="stats3">
            {HERO.stats.map((s) => (
              <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
            ))}
          </dl>
        </div>
        <Photo src={HERO.photo} alt="Клуб PsyPC" brackets className="hero__media">
          <div className="hero__badge">
            <span>{HERO.nextEvent.label}</span>
            <strong>{HERO.nextEvent.title}</strong>
            <em>{HERO.nextEvent.date}</em>
          </div>
        </Photo>
      </div>
    </section>
  );
}
