import Photo from './Photo';
import Head from './Head';
import { TEAMS } from '../lib/data';

export default function Teams() {
  return (
    <section className="section" id="teams">
      <div className="container">
        <Head label="Команды" title="Наши команды"><a href="#teams" className="link-arrow">Все команды</a></Head>
        <div className="teams">
          {TEAMS.map((t) => (
            <article className="card team" key={t.name}>
              <Photo src={t.photo} alt={t.name} className="team__photo"><span className="pill pill--dark">{t.game}</span></Photo>
              <div className="team__body">
                <h3>{t.name}</h3>
                <p className="team__ach"><i className="dot dot--orange" />{t.achievement}</p>
                <ul className="players">
                  {t.players.map(([nick, role]) => (
                    <li key={nick}><b>{nick}</b><span>{role}</span></li>
                  ))}
                </ul>
                <a href="#teams" className="link-arrow">Профиль команды</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
