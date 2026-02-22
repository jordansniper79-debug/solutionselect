import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import SEO from '../components/SEO';
import '../styles/Testimonials.css';

// Placeholder data since no real data provided yet
const testimonialsData = [
    {
        id: 1,
        name: 'أحمد العلي',
        role: 'مدير مشتريات - فندق الريتز',
        text: 'تعاملنا مع Solution Select كان ممتازاً. المنتجات ذات جودة عالية وخدمة التوصيل سريعة جداً. أنصح بالتعامل معهم.',
        avatar: 'https://ui-avatars.com/api/?name=Ahmed+Ali&background=0D8ABC&color=fff' // Placeholder avatar
    },
    {
        id: 2,
        name: 'سارة محمد',
        role: 'مديرة مدرسة خاصة',
        text: 'منتجات التعقيم التي توفرها الشركة ساعدتنا كثيراً في الحفاظ على بيئة صحية وآمنة للطلاب. شكراً لجهودكم.',
        avatar: 'https://ui-avatars.com/api/?name=Sara+Mohd&background=e83a30&color=fff'
    },
    {
        id: 3,
        name: 'م. خالد حسين',
        role: 'مدير مصنع الأغذية',
        text: 'الحلول الصناعية المخصصة لتنظيف خطوط الإنتاج كانت فعالة جداً ووفرت علينا وقتاً وجهداً كبيراً.',
        avatar: 'https://ui-avatars.com/api/?name=Khaled+H&background=28a745&color=fff'
    }
];

const Testimonials = () => {
    return (
        <div className="page-testimonials">
            <div className="testimonials-header">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    آراء العملاء
                </motion.h1>
                <p>ماذا يقول عملاؤنا عنا</p>
            </div>

            <div className="testimonials-grid">
                {testimonialsData.map((item, index) => (
                    <motion.div
                        key={item.id}
                        className="testimonial-card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                    >
                        <FaQuoteLeft className="quote-icon" />
                        <p className="testimonial-text">"{item.text}"</p>
                        <div className="testimonial-author">
                            <img src={item.avatar} alt={item.name} className="author-avatar" />
                            <div className="author-info">
                                <h4>{item.name}</h4>
                                <span>{item.role}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
