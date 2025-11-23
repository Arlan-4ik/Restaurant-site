import React from 'react'
import styles from './About.module.css'

const About = () => {
  const teamMembers = [
    {
      name: 'Анна Иванова',
      position: 'Шеф-повар',
      bio: 'Опыт работы 15 лет, обучалась в лучших ресторанах Европы',
      image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Михаил Петров',
      position: 'Су-шеф',
      bio: 'Специалист по современным техникам и молекулярной кухне',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Елена Сидорова',
      position: 'Бармен',
      bio: 'Создает уникальные коктейли с авторскими рецептами',
      image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ]

  return (
    <div className={styles.about}>
      <div className={styles.aboutHero}>
        <h1 className={styles.aboutTitle}>О нас</h1>
        <p className={styles.aboutSubtitle}>История и философия нашего ресторана</p>
      </div>

      <section className={styles.historySection}>
        <div className={styles.container}>
          <div className={styles.textContent}>
            <h2 className={`${styles.sectionTitle} slide-in-left`}>Наша история</h2>
            <p className={`${styles.sectionText} slide-in-left`}>
              ÉLÉGANCE открыл свои двери в 2018 году с целью создания 
              уникального гастрономического пространства. За эти годы 
              мы выросли из небольшого ресторана в премиальное заведение, 
              известное своим инновационным подходом к кулинарии.
            </p>
            <p className={`${styles.sectionText} slide-in-left`}>
              Наша команда постоянно совершенствует свои навыки, 
              участвует в международных конкурсах и следит за мировыми 
              трендами в ресторанном бизнесе.
            </p>
          </div>
          <div className={styles.imagePlaceholder}></div>
        </div>
      </section>

      <section className={styles.philosophySection}>
        <div className={styles.container}>
          <div className={styles.imagePlaceholder}></div>
          <div className={styles.textContent}>
            <h2 className={`${styles.sectionTitle} slide-in-right`}>Философия</h2>
            <p className={`${styles.sectionText} slide-in-right`}>
              Мы верим, что еда — это искусство. Каждое блюдо должно 
              не только удивлять вкусом, но и вызывать эмоции. 
              Мы используем только сезонные продукты от локальных 
              фермеров, поддерживая sustainable-подход.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.teamSection}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} fade-in`}>Наша команда</h2>
          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div key={index} className={`${styles.teamMember} fade-in`}>
                <div 
                  className={styles.memberPhoto}
                  style={{ backgroundImage: `url(${member.image})` }}
                ></div>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberPosition}>{member.position}</p>
                <p className={styles.memberBio}>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            <section className={styles.interiorSection}>
        <div className={styles.container}>
          <div className={styles.textContent}>
            <h2 className={`${styles.sectionTitle} slide-in-left`}>Интерьер</h2>
            <p className={`${styles.sectionText} slide-in-left`}>
              Пространство ресторана создано известным дизайнером 
              и сочетает в себе минимализм с элементами ар-деко. 
              Мы уделили особое внимание акустике, освещению и 
              комфорту наших гостей.
            </p>
          </div>
          <div className={styles.imagePlaceholder}></div>
        </div>
      </section>
    </div>
  )
}

export default About