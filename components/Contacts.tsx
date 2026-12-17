import Photo from './Photo';
import Head from './Head';
import ContactForm from './ContactForm';
import { CONTACT } from '../lib/data';

export default function Contacts() {
  const rows = [['Адрес', CONTACT.address], ['Телефон', CONTACT.phone], ['Telegram', CONTACT.telegram], ['Email', CONTACT.email], ['Режим работы', CONTACT.hours]];
  return (
    <section className="section section--alt" id="contacts">
      <div className="container contacts__grid">
        <div className="contacts__info">
          <Head label="Контакты" title="Свяжитесь с нами" />
          <dl className="contact-list">
            {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <img 
  src="https://static-maps.yandex.ru/1.x/?ll=38.896,47.236&z=13&l=map&size=600,250&pt=38.896,47.236,pm2rdm" 
  alt="Карта Таганрога" 
  style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '12px' }}
/>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
