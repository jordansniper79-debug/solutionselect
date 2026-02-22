import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import Button from '../components/Button';
import SEO from '../components/SEO';
import { useCart } from '../context/CartContext';
import '../styles/Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

    // EmailJS Config
    const YOUR_SERVICE_ID = "service_dfkw2w8";
    const YOUR_TEMPLATE_ID = "template_1qr0wro";
    const YOUR_PUBLIC_KEY = "Rz31g-xqceyFgclNf";

    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const { cartItems, clearCart } = useCart();

    // Auto-fill message
    useEffect(() => {
        if (cartItems.length > 0) {
            const itemsList = cartItems.map(item => `- ${item.name} (${item.id})`).join('\n');
            const quoteRequest = `مرحباً، أود طلب عرض سعر وتجربة عينات مجانية للمنتجات التالية لضمان جودتها:\n\n${itemsList}\n\nشكراً.`;
            setFormData(prev => ({ ...prev, message: quoteRequest }));
        }
    }, [cartItems]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'الاسم مطلوب';
        if (!formData.email.trim()) {
            newErrors.email = 'البريد الإلكتروني مطلوب';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'البريد الإلكتروني غير صحيح';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'رقم الهاتف مطلوب';
        } else if (formData.phone.length < 9) {
            newErrors.phone = 'رقم الهاتف يبدو قصيراً جداً';
        }
        if (!formData.message.trim()) newErrors.message = 'الرسالة مطلوبة';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSending(true);
        setSubmitStatus(null);

        emailjs.sendForm(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, form.current, YOUR_PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                setSubmitStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
                if (cartItems.length > 0) clearCart();
            }, (error) => {
                console.log(error.text);
                setSubmitStatus('error');
            })
            .finally(() => {
                setIsSending(false);
                // Clear status after a few seconds
                setTimeout(() => setSubmitStatus(null), 5000);
            });
    };

    return (
        <div className="page-contact">
            <SEO title="اتصل بنا" />
            <div className="contact-header">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    اتصل بنا
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    نحن هنا للإجابة على جميع استفساراتكم وبدء شراكة ناجحة
                </motion.p>
            </div>

            <div className="contact-container">

                {/* Contact Info */}
                <motion.div
                    className="contact-info-section"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    <div className="info-card">
                        <div className="info-item">
                            <div className="icon-wrapper"><FaPhone /></div>
                            <div className="info-content">
                                <h3>رقم الهاتف</h3>
                                <p dir="ltr">+962 7 9947 7239</p>
                                <p dir="ltr">+962 7 8561 5160</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="icon-wrapper"><FaEnvelope /></div>
                            <div className="info-content">
                                <h3>البريد الإلكتروني</h3>
                                <p>solutionselect.jo1@gmail.com</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="icon-wrapper"><FaMapMarkerAlt /></div>
                            <div className="info-content">
                                <h3>الموقع</h3>
                                <p>عمان، الأردن</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="icon-wrapper"><FaClock /></div>
                            <div className="info-content">
                                <h3>ساعات العمل</h3>
                                <p>السبت - الخميس: 9:00 صباحاً - 5:00 مساءً</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    className="contact-form-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                >
                    <div className="form-card">
                        <div className="form-instructions">
                            <strong>ملاحظة هامة:</strong> جميع العينات مجانية 100%. يرجى تعبئة البيانات بدقة لضمان الوصول.
                        </div>

                        <form ref={form} onSubmit={handleSubmit} noValidate>
                            <div className="form-group">
                                <label htmlFor="name">الاسم الكامل</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="أدخل اسمك الكامل"
                                />
                                {errors.name && <span className="error-text">{errors.name}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">البريد الإلكتروني</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your-email@example.com"
                                />
                                {errors.email && <span className="error-text">{errors.email}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">رقم الهاتف</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="079xxxxxxx"
                                />
                                {errors.phone && <span className="error-text">{errors.phone}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">الرسالة</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="كيف يمكننا مساعدتك؟"
                                ></textarea>
                                {errors.message && <span className="error-text">{errors.message}</span>}
                            </div>

                            <div className="form-actions">
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="large"
                                    className="submit-btn"
                                    isLoading={isSending}
                                    disabled={isSending}
                                >
                                    {isSending ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                                </Button>
                            </div>

                            {submitStatus === 'success' && (
                                <motion.div
                                    className="message-success"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                >
                                    <FaCheckCircle /> تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.
                                </motion.div>
                            )}

                            {submitStatus === 'error' && (
                                <motion.div
                                    className="message-error"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                >
                                    <FaExclamationCircle /> عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.
                                </motion.div>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
