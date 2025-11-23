import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.logo}>
          ÉLÉGANCE
        </Link>
        
        <ul className={styles.navLinks}>
          <li>
            <Link 
              to="/" 
              className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}
            >
              Главная
            </Link>
          </li>
          <li>
            <Link 
              to="/menu" 
              className={`${styles.navLink} ${location.pathname === '/menu' ? styles.active : ''}`}
            >
              Меню
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              className={`${styles.navLink} ${location.pathname === '/about' ? styles.active : ''}`}
            >
              О нас
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className={`${styles.navLink} ${location.pathname === '/contact' ? styles.active : ''}`}
            >
              Контакты
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar