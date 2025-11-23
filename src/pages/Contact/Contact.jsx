import React, { useState } from "react";
import styles from "./Contact.module.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь будет логика отправки формы
    console.log("Form submitted:", formData);
    alert("Стол успешно забронирован! Мы свяжемся с вами для подтверждения.");
  };

  return (
    <div className={styles.contact}>
      <div className={styles.contactHero}>
        <h1 className={styles.contactTitle}>Контакты</h1>
        <p className={styles.contactSubtitle}>
          Свяжитесь с нами и забронируйте стол
        </p>
      </div>

      <div className={styles.contactContent}>
        <div className={styles.container}>
          <div className={styles.infoSection}>
            <h2 className={styles.sectionTitle}>Контактная информация</h2>

            <div className={styles.contactItem}>
              <h3>Адрес</h3>
              <p>Москва, ул. Премиальная, 1</p>
              <p>БЦ "Элеганс", 2 этаж</p>
            </div>

            <div className={styles.contactItem}>
              <h3>Телефон</h3>
              <p>+7 (999) 123-45-67</p>
            </div>

            <div className={styles.contactItem}>
              <h3>График работы</h3>
              <p>Понедельник - Воскресенье</p>
              <p>12:00 - 23:00</p>
              <p>Без выходных</p>
            </div>

            <div className={styles.contactItem}>
              <h3>Email</h3>
              <p>info@elegance-restaurant.ru</p>
            </div>
          </div>

          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Бронирование стола</h2>
            <form className={styles.bookingForm} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Имя</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Телефон</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="date">Дата</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="time">Время</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="guests">Количество гостей</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                >
                  <option value="1">1 человек</option>
                  <option value="2">2 человека</option>
                  <option value="3">3 человека</option>
                  <option value="4">4 человека</option>
                  <option value="5">5 человек</option>
                  <option value="6">6 человек</option>
                  <option value="7">7 человек</option>
                  <option value="8">8+ человек</option>
                </select>
              </div>

              <button type="submit" className={styles.submitButton}>
                Забронировать стол
              </button>
            </form>
          </div>
        </div>

        <div className={styles.mapSection}>
          <div className={styles.mapPlaceholder}>
            <h3>Карта расположения</h3>
            <p>Москва, ул. Премиальная, 1</p>
            <div className={styles.mapImage}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
