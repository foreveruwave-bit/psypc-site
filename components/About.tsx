import Photo from './Photo';
import Head from './Head';
import { ABOUT, ZONES } from '../lib/data';

export default function About() {
  return (
    <section className="section section--alt" id="about">
      <div className="container">
        <div className="about__row">
          <div className="about__text">
            <Head label="О клубе" title="Больше, чем компьютерный клуб" />
            <p className="lead">
              PsyPC основан командой игроков и тренеров, которые хотят сделать киберспорт профессиональным и доступным.
              Это тренировочная база, зал для всех гостей и сообщество, где можно найти команду и вырасти до уровня турниров.
            </p>
            <ol className="goals">
              {ABOUT.goals.map((g, i) => (
                <li key={g.title}>
                  <b>0{i + 1}</b>
                  <div><strong>{g.title}</strong><span>{g.text}</span></div>
                </li>
              ))}
            </ol>
            <dl className="achievements">
              {ABOUT.achievements.map((a) => (
                <div key={a.label}><dt>{a.value}</dt><dd>{a.label}</dd></div>
              ))}
            </dl>
          </div>
          <Photo src={ABOUT.photo} alt="Клуб изнутри" brackets className="about__photo" />
        </div>

        <div className="zones-head">
          <h3>Игровые зоны и цены</h3>
          <a href="#contacts" className="link-arrow">Все тарифы</a>
        </div>
        <div className="zones">
          {ZONES.map((z) => (
            <article className="card zone" key={z.title}>
              <Photo src={z.photo} alt={z.title} className="zone__photo" />
              <div className="zone__body">
                <h4>{z.title}</h4>
                <p>{z.text}</p>
                <div className="zone__foot">
                  <strong>{z.price}</strong>
                  <a href="#contacts" className="link-arrow">Забронировать</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
