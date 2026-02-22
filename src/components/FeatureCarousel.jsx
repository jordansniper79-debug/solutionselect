import React from 'react';
import { motion } from 'framer-motion';
import { FaShippingFast, FaShieldAlt, FaLeaf, FaFlask } from 'react-icons/fa';
import '../styles/FeatureCarousel.css';

const features = [
    {
        id: 1,
        icon: <FaShippingFast />,
        title: "سرعة في التوريد",
        desc: "سلسلة إمداد قوية تضمن وصول طلباتكم في الوقت المحدد، لنحافظ على استمرارية أعمالكم دون توقف."
    },
    {
        id: 2,
        icon: <FaShieldAlt />,
        title: "ضمان الجودة",
        desc: "مصداقية عالية ومنتجات مطابقة لأعلى المواصفات القياسية، لضمان سلامتكم وسلامة مرافقكم."
    },
    {
        id: 3,
        icon: <FaFlask />,
        title: "تركيبات مبتكرة",
        desc: "نطور حلولاً كيميائية خاصة تناسب التحديات الفريدة التي تواجهونها في بيئة العمل."
    },
    {
        id: 4,
        icon: <FaLeaf />,
        title: "التزام بيئي",
        desc: "نؤمن بالاستدامة، لذا نقدم منتجات صديقة للبيئة تحافظ على صحة الإنسان وكوكب الأرض."
    }
];

const FeatureCarousel = () => {
    return (
        <div className="feature-carousel-container">
            <div className="carousel-viewport">
                <div className="carousel-track-static">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="carousel-card-wrapper"
                        >
                            <motion.div
                                className="carousel-card"
                                whileHover={{ y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="card-icon-wrapper">
                                    {feature.icon}
                                </div>
                                <h3 className="card-title">{feature.title}</h3>
                                <p className="card-desc">{feature.desc}</p>
                                <div className="card-decoration"></div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeatureCarousel;
