import React from 'react'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>ÉLÉGANCE</h3>
          <p className={styles.footerText}>
            Премиальный ресторан с авторской кухней и неповторимой атмосферой.
          </p>
        </div>
        
        <div className={styles.footerSection}>
          <h4 className={styles.footerSubtitle}>Контакты</h4>
          <p className={styles.footerText}>+7 (999) 123-45-67</p>
          <p className={styles.footerText}>Москва, ул. Премиальная, 1</p>
        </div>
        
        <div className={styles.footerSection}>
          <h4 className={styles.footerSubtitle}>Часы работы</h4>
          <p className={styles.footerText}>Пн-Вс: 12:00 - 23:00</p>
          <p className={styles.footerText}>Без выходных</p>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <p>&copy; 2024 ÉLÉGANCE. Все права защищены.</p>
      </div>
    </footer>
  )
}

export default Footer