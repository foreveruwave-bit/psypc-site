import Logo from './Logo';

export default function GiftCard() {
  return (
    <div className="giftcard">
      <div className="giftcard__face">
        <svg className="giftcard__psi" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" aria-hidden="true">
          <path d="M26 30 V58 A34 34 0 0 0 94 58 V30" /><path d="M60 12 V106" />
        </svg>
        <div className="giftcard__top">
          <Logo />
          <span className="giftcard__badge">Пригласительная карта</span>
        </div>
        <div className="giftcard__mid">
          <span className="giftcard__kicker">Подарок за открытие клуба</span>
          <span className="giftcard__big">3 часа</span>
          <span className="giftcard__sub">бесплатной игры</span>
          <span className="giftcard__desc">За компьютером, в VR или на PS5 — на ваш выбор</span>
        </div>
        <div className="giftcard__bottom">
          <div className="giftcard__zones"><span>PC</span><span>VR</span><span>PS5</span></div>
          <span className="giftcard__badge giftcard__badge--dot"><i className="dot dot--orange" />Открытие клуба</span>
        </div>
      </div>
    </div>
  );
}
