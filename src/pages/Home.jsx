import React from 'react';
import { FaShippingFast, FaShieldAlt, FaLeaf, FaFlask, FaCheckCircle } from 'react-icons/fa';
import Button from '../components/Button';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import FeatureCarousel from '../components/FeatureCarousel';
import '../styles/Home.css';

const Home = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <div className="page-home">
            <SEO title="الرئيسية" />

            {/* Hero Section */}
            <Hero />

            {/* Features Section (Carousel) */}
            <section className="features-section">
                <div className="section-container" style={{ maxWidth: '100%', padding: 0 }}>
                    <div className="section-header text-center" style={{ textAlign: 'center', marginBottom: '2rem', padding: '0 1rem' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '900', color: 'var(--color-primary-dark)', marginBottom: '1rem', fontFamily: "'Cairo', sans-serif" }}>
                            تميزنا يكمن في التفاصيل
                        </h2>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>نحرص على تقديم أفضل تجربة لعملائنا من خلال معايير جودة صارمة</p>
                    </div>

                    <FeatureCarousel />
                </div>
            </section>

            {/* About Preview */}
            <section className="about-preview">
                <div className="section-container">
                    <div className="about-preview-card" style={{
                        maxWidth: '1000px',
                        margin: '0 auto',
                        background: 'white',
                        padding: '4rem',
                        borderRadius: '2rem',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.05)',
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div className="about-content relative z-10">
                            <h2 style={{
                                fontSize: '3rem',
                                fontWeight: '900',
                                marginBottom: '2rem',
                                color: 'var(--color-primary-dark)',
                                letterSpacing: '-1px'
                            }}>
                                عن مؤسستنا
                            </h2>
                            <div className="divider" style={{
                                width: '60px',
                                height: '6px',
                                background: 'var(--color-secondary)',
                                margin: '0 auto 2.5rem',
                                borderRadius: '10px'
                            }}></div>
                            <p style={{
                                fontSize: '1.4rem',
                                marginBottom: '3rem',
                                lineHeight: '2.2',
                                color: '#555',
                                fontWeight: '500'
                            }}>
                                في <strong style={{ color: 'var(--color-primary)' }}>Solution Select</strong>، لا نقدم مجرد منظفات، بل نقدم نظاماً متكاملاً للنظافة والصحة العامة.
                                بقيادة مؤسسة محمود بدير، نسعى لترسيخ مفاهيم جديدة في عالم الصناعات الكيميائية،
                                معتمدين على البحث العلمي والخبرة العملية لتقديم منتجات فعالة وآمنة.
                            </p>
                            <Button to="/services" variant="secondary" size="large" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
                                اكتشف خدماتنا
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Feature Row Component (Vertical Layout)
const FeatureRow = ({ icon, title, desc, variants }) => (
    <motion.div className="feature-row" variants={variants}>
        <div className="feature-icon-wrapper">
            {icon}
        </div>
        <div className="feature-content">
            <h3 className="feature-title">{title}</h3>
            <p className="feature-desc">{desc}</p>
        </div>
        <div className="feature-check">
            <FaCheckCircle />
        </div>
    </motion.div>
);

export default Home;
