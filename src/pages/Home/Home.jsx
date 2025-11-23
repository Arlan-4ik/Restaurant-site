import React from "react";
import Hero from "../../components/Hero/Hero";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.home}>
      <Hero />

      <section className={`${styles.section} ${styles.aboutSection}`}>
        <div className={styles.container}>
          <div className={styles.textContent}>
            <h2 className={`${styles.sectionTitle} slide-in-left`}>
              О ресторане
            </h2>
            <p className={`${styles.sectionText} slide-in-left`}>
              ÉLÉGANCE — это не просто ресторан, это искусство гастрономии. Мы
              создаем уникальные блюда, сочетающие в себе традиционные техники и
              современные подходы. Каждый элемент нашего меню — это результат
              тщательной работы шеф-повара и его команды.
            </p>
          </div>
          <div className={styles.imagePlaceholder}></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.valuesSection}`}>
        <div className={styles.container}>
          <div className={styles.imagePlaceholder}></div>
          <div className={styles.textContent}>
            <h2 className={`${styles.sectionTitle} slide-in-right`}>
              Наши ценности
            </h2>
            <p className={`${styles.sectionText} slide-in-right`}>
              Мы верим в качество, сезонность и локальные продукты. Наша
              философия — создавать незабываемые впечатления через вкус,
              текстуры и ароматы. Каждое блюдо рассказывает свою историю.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.kitchenSection}`}>
        <div className={styles.container}>
          <div className={styles.textContent}>
            <h2 className={`${styles.sectionTitle} slide-in-left`}>
              Особенности кухни
            </h2>
            <p className={`${styles.sectionText} slide-in-left`}>
              Наша кухня — это фьюжн современных европейских техник и азиатских
              влияний. Мы экспериментируем с текстурами, создаем сложные соусы и
              уделяем особое внимание визуальной составляющей каждого блюда.
            </p>
          </div>
          <div className={styles.imagePlaceholder}></div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.whyUsSection}`}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} fade-in`}>
            Почему выбирают нас
          </h2>
          <div className={styles.featuresGrid}>
            <div className={`${styles.feature} fade-in`}>
              <h3>Авторские блюда</h3>
              <p>Уникальные рецепты, созданные нашим шеф-поваром</p>
            </div>
            <div className={`${styles.feature} fade-in`}>
              <h3>Премиальные ингредиенты</h3>
              <p>Только лучшие продукты от проверенных поставщиков</p>
            </div>
            <div className={`${styles.feature} fade-in`}>
              <h3>Идеальная атмосфера</h3>
              <p>Современный интерьер с вниманием к деталям</p>
            </div>
            <div className={`${styles.feature} fade-in`}>
              <h3>Профессиональный сервис</h3>
              <p>Забота о каждом госте на высшем уровне</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
