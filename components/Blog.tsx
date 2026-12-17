import Photo from './Photo';
import Head from './Head';
import { POSTS } from '../lib/data';

export default function Blog() {
  const f = POSTS.featured;
  return (
    <section className="section section--alt" id="blog">
      <div className="container">
        <Head label="Блог" title="Новости и статьи"><a href="#blog" className="link-arrow">Все статьи</a></Head>
        <div className="blog__grid">
          <article className="card post post--featured">
            <Photo src={f.photo} alt={f.title} className="post__photo" />
            <div className="post__body">
              <div className="post__meta"><span className="pill pill--light">{f.cat}</span><time>{f.date}</time></div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <a href={f.href} className="link-arrow">Читать</a>
            </div>
          </article>
          <div className="blog__list">
            {POSTS.list.map((p) => (
              <a className="card post post--row" href={p.href} key={p.title}>
                <Photo src={p.photo} alt={p.title} className="post__thumb" />
                <div>
                  <div className="post__meta"><span className="pill pill--light">{p.cat}</span><time>{p.date}</time></div>
                  <h4>{p.title}</h4>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
