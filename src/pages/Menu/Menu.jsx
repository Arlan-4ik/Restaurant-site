import React, { useState } from 'react'
import styles from './Menu.module.css'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const menuItems = [
    {
      id: 1,
      name: 'Утиная грудка',
      description: 'С вишневым соусом и картофельным пюре',
      price: '₽2900',
      category: 'hot',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      name: 'Том-ям',
      description: 'Тайский суп с креветками и кокосовым молоком',
      price: '₽1800',
      category: 'soups',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d96f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      name: 'Цезарь с креветками',
      description: 'С пармезаном и домашним соусом',
      price: '₽1600',
      category: 'salads',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 4,
      name: 'Тирамису',
      description: 'Классический итальянский десерт',
      price: '₽1200',
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 5,
      name: 'Негрони',
      description: 'Классический коктейль с джином',
      price: '₽1500',
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 6,
      name: 'Стейк Рибай',
      description: 'Мраморная говядина с трюфельным соусом',
      price: '₽3500',
      category: 'hot',
      image: 'https://images.unsplash.com/photo-1607116667981-0b3e317aec38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ]

  const categories = [
    { id: 'all', name: 'Все блюда' },
    { id: 'hot', name: 'Горячие блюда' },
    { id: 'soups', name: 'Супы' },
    { id: 'salads', name: 'Салаты' },
    { id: 'desserts', name: 'Десерты' },
    { id: 'drinks', name: 'Напитки' }
  ]

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <div className={styles.menu}>
      <div className={styles.menuHero}>
        <h1 className={styles.menuTitle}>Меню</h1>
        <p className={styles.menuSubtitle}>Авторские блюда от нашего шеф-повара</p>
      </div>

      <div className={styles.menuContent}>
        <div className={styles.categories}>
          {categories.map(category => (
            <button
              key={category.id}
              className={`${styles.categoryButton} ${
                activeCategory === category.id ? styles.active : ''
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className={styles.menuGrid}>
          {filteredItems.map(item => (
            <div key={item.id} className={styles.menuItem}>
              <div 
                className={styles.itemImage}
                style={{ backgroundImage: `url(${item.image})` }}
              ></div>
              <div className={styles.itemContent}>
                <div className={styles.itemHeader}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <span className={styles.itemPrice}>{item.price}</span>
                </div>
                <p className={styles.itemDescription}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Menu