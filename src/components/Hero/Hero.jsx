import React from 'react'
import styles from './Hero.module.css'

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroOverlay}></div>
      <div className={styles.heroContent}>
        <h1 className={`${styles.heroTitle} fade-in`}>
          Добро пожаловать в наш ресторан
        </h1>
        <p className={`${styles.heroSubtitle} fade-in`}>
          Премиальная кухня и авторские блюда
        </p>
        <button className={styles.ctaButton}>
          Забронировать стол
        </button>
      </div>
    </section>
  )
}

export default Hero