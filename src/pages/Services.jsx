import React from 'react';
import { motion } from 'framer-motion';
import { FaFlask, FaIndustry, FaBroom, FaCheckCircle, FaHandshake, FaTruck, FaVial, FaBoxOpen } from 'react-icons/fa';
import SEO from '../components/SEO';
import Button from '../components/Button';
import '../styles/Services.css';

const servicesData = [
    {
        id: 'production',
        title: 'إنتاج المنظفات والمعقمات',
        desc: 'تصنيع منظفات ومعقمات عالية الجودة وفق معايير عالمية.',
        icon: <FaFlask />,
        items: [
            'منظفات الأسطح',
            'معقمات اليدين',
            'منظفات الأرضيات',
            'منظفات السجاد'
        ]
    },
    {
        id: 'solutions',
        title: 'حلول تنظيف مخصصة',
        desc: 'دراسة احتياجاتك وتقديم حلول كيميائية تناسب منشأتك.',
        icon: <FaHandshake />,
        items: [
            'حلول للمستشفيات',
            'تنظيف المصانع',
            'تعقيم المستودعات',
            'تنظيف الأجهزة الطبية'
        ]
    },
    {
        id: 'housekeeping',
        title: 'التدبير المنزلي والتجاري',
        desc: 'منتجات متخصصة لقطاع الضيافة والفنادق والشركات.',
        icon: <FaBroom />,
        items: [
            'صيانة دورية',
            'تنظيف المكاتب',
            'خدمات ما بعد البناء',
            'تنظيف المرافق العامة'
        ]
    },
    {
        id: 'chemical-specialized',
        title: 'كيماويات متخصصة (CIP)',
        desc: 'مواد تنظيف قوية وفعالة للقطاع الصناعي والإنتاجي.',
        icon: <FaIndustry />,
        items: [
            'للمطاعم والفنادق',
            'للمصانع الغذائية',
            'لغرف العمليات',
            'للأماكن المعقمة'
        ]
    },
    {
        id: 'consulting',
        title: 'استشارات وتدريب',
        desc: 'نشاركك الخبرة لضمان أفضل نتائج وأعلى مستويات الأمان.',
        icon: <FaCheckCircle />,
        items: [
            'اختيار المواد',
            'تدريب السلامة',
            'تحسين الكفاءة',
            'تقليل الهدر'
        ]
    },
    {
        id: 'supply',
        title: 'التوريد والتوزيع',
        desc: 'شبكة توزيع موثوقة تضمن وصول المنتجات في الوقت المحدد.',
        icon: <FaTruck />,
        items: [
            'توريد مستمر',
            'أحجام متنوعة',
            'تغطية شاملة',
            'سرعة التوصيل'
        ]
    },
    {
        id: 'testing',
        title: 'الاختبارات والجودة',
        desc: 'مختبرات متطورة لضمان فعالية ومطابقة المنتجات للمواصفات.',
        icon: <FaVial />,
        items: [
            'اختبار الفعالية',
            'إزالة الجراثيم',
            'مطابقة المعايير',
            'شهادات الجودة'
        ]
    },
    {
        id: 'packaging',
        title: 'Private Labeling',
        desc: 'نصنع لك منتجاتك الخاصة تحت قناع علامتك التجارية.',
        icon: <FaBoxOpen />,
        items: [
            'تصميم العبوات',
            'تعبئة وتغليف',
            'تخصيص كامل',
            'دعم فني'
        ]
    }
];

const Services = () => {
    return (
        <div className="page-services">
            <SEO title="خدماتنا" />

            <div className="services-hero">
                <div className="services-hero-content">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        حلولنا وخدماتنا
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        نقدم منظومة متكاملة من الحلول الكيميائية وخدمات التنظيف التي ترتقي بمعايير عملك.
                    </motion.p>
                </div>
            </div>

            <div className="services-container">
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className="service-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="service-icon-wrapper">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.desc}</p>

                            <ul className="service-features">
                                {service.items.map((item, idx) => (
                                    <li key={idx}>
                                        <span className="bullet"></span> {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="services-cta"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <h2>هل تبحث عن حل مخصص لمنشأتك؟</h2>
                    <p>فريقنا من الخبراء جاهز لدراسة احتياجاتك وتقديم العرض الأنسب.</p>
                    <Button to="/contact" variant="primary" size="large">
                        تواصل معنا الآن
                    </Button>
                </motion.div>
            </div>
        </div>
    );
};

export default Services;
