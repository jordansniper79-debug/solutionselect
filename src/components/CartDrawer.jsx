import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import Button from './Button';
import '../styles/components/CartDrawer.css'; // Import new styles

// Helper to resolve image similarly to Products.jsx
const productImages = import.meta.glob('/src/assets/products/**/*.{png,jpg,jpeg,svg,webp}', { eager: true });
const getProductImage = (dataPath) => {
    if (!dataPath) return null;
    if (productImages[dataPath]) return productImages[dataPath].default;
    const normalize = (path) => path.toLowerCase().replace(/\.[^/.]+$/, "");
    const targetBase = normalize(dataPath);
    const matchingKey = Object.keys(productImages).find(key => normalize(key) === targetBase);
    return matchingKey ? productImages[matchingKey].default : null;
};

const CartDrawer = () => {
    const { isCartOpen, toggleCart, removeFromCart, cartItems, clearCart } = useCart();
    const navigate = useNavigate();
    const [showWarning, setShowWarning] = useState(false);

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            setShowWarning(true);
            return;
        }
        toggleCart();
        navigate('/contact');
    };

    const handleBrowse = () => {
        setShowWarning(false);
        toggleCart();
        navigate('/products');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        className="cart-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                    >
                        <motion.div
                            className="cart-drawer"
                            initial={{ x: '-100%' }} // Enter from Left (in RTL, this usually means Left side)
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="cart-header">
                                <div className="header-top">
                                    <h2>طلباتي <span style={{ fontSize: '0.9em', color: 'var(--color-text-light)', fontWeight: 400 }}>({cartItems.length})</span></h2>
                                    <button className="close-btn" onClick={toggleCart}>&times;</button>
                                </div>
                                {cartItems.length > 0 && (
                                    <button className="clear-cart-btn" onClick={clearCart}>
                                        <FaTrash /> إفراغ السلة
                                    </button>
                                )}
                            </div>

                            <div className="cart-items">
                                {cartItems.length === 0 ? (
                                    <div className="empty-cart">
                                        <div style={{ fontSize: '3rem', color: '#eee' }}><FaShoppingCart /></div>
                                        <p>لم تقم بإضافة أي عينات بعد.</p>
                                        <Button variant="outline" onClick={handleBrowse} size="small">
                                            تصفح المنتجات
                                        </Button>
                                    </div>
                                ) : (
                                    <AnimatePresence>
                                        {cartItems.map((item) => {
                                            const img = getProductImage(item.image);
                                            return (
                                                <motion.div
                                                    key={item.id}
                                                    className="cart-item"
                                                    layout
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9 }}
                                                >
                                                    <img src={img || '/placeholder.png'} alt={item.name} className="cart-item-thumbnail" loading="lazy" decoding="async" />
                                                    <div className="cart-item-info">
                                                        <span className="cart-item-name">{item.name}</span>
                                                        <span className="cart-item-meta">عينة مجانية</span>
                                                    </div>
                                                    <button
                                                        className="remove-btn"
                                                        onClick={() => removeFromCart(item.id)}
                                                        title="إزالة"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                )}
                            </div>

                            <div className="cart-footer">
                                <div className="cart-note">
                                    <strong>ملاحظة:</strong> جميع العينات مجانية. يرجى تزويدنا بمعلومات اتصال دقيقة.
                                </div>
                                <Button variant="primary" size="large" onClick={handleCheckout} style={{ width: '100%', justifyContent: 'center' }}>
                                    طلب عرض سعر
                                </Button>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Warning Modal */}
                    {showWarning && (
                        <div className="modal-overlay" onClick={() => setShowWarning(false)}>
                            <motion.div
                                className="modal-content"
                                initial={{ scale: 0.5 }}
                                animate={{ scale: 1 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="modal-icon">⚠️</div>
                                <h3 className="modal-title">السلة فارغة</h3>
                                <p className="modal-text">يرجى اختيار منتجات قبل المتابعة.</p>
                                <div className="modal-actions">
                                    <Button onClick={handleBrowse} variant="primary">تصفح</Button>
                                    <Button onClick={() => setShowWarning(false)} variant="outline">إغلاق</Button>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
