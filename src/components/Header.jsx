import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext'; // Import Cart Context
import '../styles/components/Header.css';
import logo from '../assets/logo_header.png'; // Revert to original logo

const Header = () => {
    const [click, setClick] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { toggleCart } = useCart(); // Use Cart Context
    const location = useLocation();

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);
    const handleCartClick = (e) => {
        e.preventDefault();
        closeMobileMenu();
        toggleCart();
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll to top when location changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                {/* 1. Logo Section (Right) */}
                <div className="header-logo">
                    <Link to="/" className="logo-link" onClick={closeMobileMenu}>
                        <img src={logo} alt="Solution Select" className="logo-image" />
                    </Link>
                </div>

                {/* 2. Navigation Section (Center) */}
                <nav className={click ? 'nav-menu active' : 'nav-menu'}>
                    <Link to="/" className={`nav-links ${location.pathname === '/' ? 'active-link' : ''}`} onClick={closeMobileMenu}>
                        الرئيسية
                    </Link>
                    <Link to="/products" className={`nav-links ${location.pathname === '/products' ? 'active-link' : ''}`} onClick={closeMobileMenu}>
                        المنتجات
                    </Link>
                    <Link to="/services" className={`nav-links ${location.pathname === '/services' ? 'active-link' : ''}`} onClick={closeMobileMenu}>
                        الخدمات
                    </Link>
                    <Link to="/testimonials" className={`nav-links ${location.pathname === '/testimonials' ? 'active-link' : ''}`} onClick={closeMobileMenu}>
                        آراء العملاء
                    </Link>
                    <Link to="/contact" className={`nav-links ${location.pathname === '/contact' ? 'active-link' : ''}`} onClick={closeMobileMenu}>
                        اتصل بنا
                    </Link>
                </nav>

                {/* 3. Actions Section (Left) */}
                <div className="header-actions">
                    <Link to="/contact" className="btn-quote">
                        طلب عرض سعر
                    </Link>

                    <div className="nav-cart-icon" onClick={handleCartClick}>
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ display: 'flex', alignItems: 'center', color: 'var(--color-primary)', fontSize: '1.4rem' }}
                        >
                            <FaShoppingCart />
                        </motion.div>
                    </div>

                    <div className="mobile-icon" onClick={handleClick}>
                        {click ? <FaTimes /> : <FaBars />}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
