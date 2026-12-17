'use client';
import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <h3>Напишите нам</h3>
      <div className="form__row">
        <label>Имя<input name="name" type="text" placeholder="Ваше имя" required /></label>
        <label>Telegram или телефон<input name="contact" type="text" placeholder="@username" required /></label>
      </div>
      <label>Тема<input name="subject" type="text" placeholder="Бронь, турнир, сотрудничество" /></label>
      <label>Сообщение<textarea name="message" rows={5} placeholder="Ваше сообщение…" required /></label>
      <button className="btn btn--primary" type="submit">Отправить сообщение</button>
      {sent && <p className="form__ok" role="status">Спасибо! Мы свяжемся с вами в ближайшее время.</p>}
    </form>
  );
}
