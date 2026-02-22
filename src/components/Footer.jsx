import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp, FaArrowUp, FaLinkedin } from 'react-icons/fa';
import '../styles/components/Footer.css';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="footer">
            <div className="footer-bg-overlay"></div>
            <div className="footer-container">

                {/* Column 1: Company Bio */}
                <div className="footer-section brand-section">
                    <h2 className="footer-logo">Solution Select</h2>
                    <p className="footer-tagline">For Hygiene Systems</p>
                    <p className="footer-bio">
                        شريككم الاستراتيجي لليئة أكثر أماناً ونظافة. نقدم حلولاً كيميائية مبتكرة وفق أعلى معايير الجودة العالمية للمطاعم، الفنادق، والمستشفيات.
                    </p>
                    <div className="social-icons">
                        <a href="https://web.facebook.com/profile.php?id=61558005767268" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
                        <a href="https://www.instagram.com/solution.select" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                        <a href="https://wa.me/962799477239" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
                        <a href="#" aria-label="LinkedIn" className="disabled-link"><FaLinkedin /></a>
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="footer-section links-section">
                    <h3>روابط سريعة</h3>
                    <ul className="footer-links">
                        <li><Link to="/" onClick={scrollToTop}>الرئيسية</Link></li>
                        <li><Link to="/about" onClick={scrollToTop}>من نحن</Link></li>
                        <li><Link to="/products" onClick={scrollToTop}>منتجاتنا</Link></li>
                        <li><Link to="/services" onClick={scrollToTop}>خدماتنا</Link></li>
                        <li><Link to="/contact" onClick={scrollToTop}>اطلب عرض سعر</Link></li>
                    </ul>
                </div>

                {/* Column 3: Services */}
                <div className="footer-section services-section">
                    <h3>قطاعاتنا</h3>
                    <ul className="footer-links">
                        <li><Link to="/products#kitchens">منتجات المطابخ</Link></li>
                        <li><Link to="/products#housekeeping">التدبير المنزلي</Link></li>
                        <li><Link to="/products#laundry">العناية بالغسيل</Link></li>
                        <li><Link to="/products#cip">التعقيم الصناعي (CIP)</Link></li>
                    </ul>
                </div>

                {/* Column 4: Contact Info */}
                <div className="footer-section contact-section">
                    <h3>تواصل معنا</h3>
                    <div className="footer-contact">
                        <div className="contact-row">
                            <FaPhone className="contact-icon" />
                            <div className="contact-text">
                                <span dir="ltr">+962 7 9947 7239</span>
                                <span dir="ltr">+962 7 8561 5160</span>
                            </div>
                        </div>
                        <div className="contact-row">
                            <FaEnvelope className="contact-icon" />
                            <span>solutionselect.jo1@gmail.com</span>
                        </div>
                        <div className="contact-row">
                            <FaMapMarkerAlt className="contact-icon" />
                            <span>عمان، الأردن</span>
                        </div>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>&copy; {new Date().getFullYear()} Solution Select. جميع الحقوق محفوظة.</p>
                    <button onClick={scrollToTop} className="back-to-top" aria-label="Back to Top">
                        <FaArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
