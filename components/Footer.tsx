import Logo from './Logo';
import { CONTACT } from '../lib/data';

const cols: [string, [string, string][]][] = [
  ['Клуб', [['О клубе', '#about'], ['Команды', '#teams'], ['События', '#events']]],
  ['Информация', [['Спонсоры', '#sponsors'], ['Блог', '#blog'], ['Галерея', '#gallery']]],
  ['Помощь', [['Контакты', '#contacts'], ['Поддержка', '#support'], ['Условия акции', '#promo']]],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__about">
            <Logo href="#home" />
            <p>Киберспортивный клуб: игровые ПК, VR, PS5, команды и турниры.</p>
          </div>
          {cols.map(([h, items]) => (
            <div key={h} className="footer__col">
              <h5>{h}</h5>
              {items.map(([t, href]) => (<a key={t} href={href}>{t}</a>))}
            </div>
          ))}
          <div className="footer__col">
            <h5>Связь</h5>
            <a href="#contacts">{CONTACT.telegram}</a>
            <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>{CONTACT.phone}</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 PsyPC. Все права защищены.</span>
          <span>Политика конфиденциальности · Условия акции</span>
        </div>
      </div>
    </footer>
  );
}
