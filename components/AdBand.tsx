import GiftCard from './GiftCard';

type AdBandProps = { id: string; title: string; text: string };

export default function AdBand({ id, title, text }: AdBandProps) {
  return (
    <section className="adband" id={id} aria-label="Акция: 3 часа игры в подарок">
      <div className="container">
        <span className="adband__label">Реклама · Акция</span>
        <div className="adband__block">
          <div className="adband__stage"><GiftCard /></div>
          <div className="adband__text">
            <span className="pill pill--light"><i className="dot dot--orange" />Открытие клуба</span>
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="chips"><span>Компьютер</span><span>VR</span><span>PS5</span></div>
            <div className="btn-row">
              <a href="#contacts" className="btn btn--primary">Получить карту</a>
              <a href="#contacts" className="btn btn--ghost">Условия акции</a>
            </div>
            <small>Карту можно получить через знакомых или оформить на сайте. Действует при открытии клуба, одна карта на гостя.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
