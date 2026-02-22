import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Home.css';
import heroImage from '../assets/hero_fleet.webp';

const Hero = () => {
    return (
        <section className="hero-premium" style={{
            display: 'block',
            position: 'relative',
            background: '#f9fafb', // Light BG to match next section
            paddingBottom: '4rem'
        }}>

            {/* 1. Top Image Section - Increased Height for Clarity */}
            <div className="hero-image-wrapper" style={{
                width: '100%',
                height: '75vh', // Increased from 65vh for better visibility
                position: 'relative',
                overflow: 'hidden',
                borderBottomLeftRadius: '0',
                borderBottomRightRadius: '0'
            }}>
                {/* Subtle Gradient Overlay - Reduced Fog */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '150px', // Reduced from 300px
                    background: 'linear-gradient(to top, #f9fafb 5%, rgba(255,255,255,0) 100%)', // Very subtle fade
                    zIndex: 3,
                    pointerEvents: 'none'
                }}></div>

                <img
                    src={heroImage}
                    alt="Solution Select Fleet"
                    className="hero-image"
                />
            </div>

            {/* 2. Overlapping Premium Card */}
            <div style={{ padding: '0 1rem', display: 'flex', justifyContent: 'center' }}>
                <motion.div
                    className="hero-card-mobile"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    <h1 className="hero-title-text">
                        Solution Select
                    </h1>

                    <h2 className="hero-subtitle-text">
                        For Hygiene Systems
                    </h2>

                    <p className="hero-desc-text">
                        نبتكر الحلول، لنصنع النقاء.
                        <br />
                        شريككم الاستراتيجي لبيئة أكثر أماناً ونظافة.
                    </p>

                    <div className="hero-btn-group">
                        <Link to="/products" className="btn-primary-premium" style={{
                            background: '#004a99',
                            color: 'white',
                            padding: '1rem 3rem',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontFamily: "'Cairo', sans-serif",
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            boxShadow: '0 10px 20px rgba(0, 74, 153, 0.3)',
                            transition: 'transform 0.2s',
                            border: '2px solid #004a99',
                            display: 'inline-block',
                            textAlign: 'center'
                        }}>
                            تصفح منتجاتنا
                        </Link>

                        <Link to="/contact" className="btn-outline-premium" style={{
                            background: 'transparent',
                            color: '#004a99',
                            border: '2px solid #004a99',
                            padding: '1rem 3rem',
                            borderRadius: '50px',
                            textDecoration: 'none',
                            fontFamily: "'Cairo', sans-serif",
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            transition: 'background 0.2s',
                            display: 'inline-block',
                            textAlign: 'center'
                        }}>
                            تواصل معنا
                        </Link>
                    </div>
                </motion.div>
            </div>

        </section>
    );
};

export default Hero;
