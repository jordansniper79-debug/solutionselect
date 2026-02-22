
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaShoppingCart, FaPumpSoap, FaSprayCan, FaHandSparkles, FaBroom, FaIndustry, FaWind, FaTools, FaLeaf, FaShieldAlt, FaUtensils, FaBed, FaTrash } from 'react-icons/fa';
import Button from '../components/Button';
import SEO from '../components/SEO';
import { productCategories } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/Products.css';

const Products = () => {
    const { addToCart, cartItems, toggleCart } = useCart();

    // State to track which section is open (null means all closed)
    const [openSection, setOpenSection] = useState(null);

    const toggleSection = (id) => {
        setOpenSection(openSection === id ? null : id);
    };

    // Scroll to the active section when it opens
    // Scroll to the active section when it opens (Smart Auto-Scroll)
    React.useEffect(() => {
        if (openSection) {
            // Wait for the accordion expansion animation to complete/layout to stabilize
            // Standard CSS transition for height is usually around 300ms-350ms
            const timeoutId = setTimeout(() => {
                const element = document.getElementById(openSection);
                if (element) {
                    // Scroll to the top of the section header ONLY
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 350); // Slight buffer over 300ms transition to ensure layout is final

            return () => clearTimeout(timeoutId);
        }
    }, [openSection]);

    return (
        <div className="page-products">
            <SEO title="المنتجات" />

            <div className="products-header">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    منتجاتنا
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    حلول تنظيف متكاملة لكافة القطاعات
                </motion.p>

                {/* Cart Summary Button (Optional, can be in Header too) */}
                <motion.button
                    className="cart-floating-btn"
                    onClick={toggleCart}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <FaShoppingCart />
                    <span className="cart-badge">{cartItems.length}</span>
                    <span className="cart-label">طلباتي</span>
                </motion.button>
            </div>

            <div className="accordion-container">
                {productCategories.map((category) => (
                    <AccordionSection
                        key={category.id}
                        category={category}
                        isOpen={openSection === category.id}
                        onToggle={() => toggleSection(category.id)}
                        addToCart={addToCart}
                    />
                ))}
            </div>
        </div>
    );
};

const getCategoryIcon = (id) => {
    switch (id) {
        case 'kitchens': return <FaUtensils />; // Need to import or use Industry
        case 'housekeeping': return <FaBed />;
        default: return <FaIndustry />;
    }
};

const AccordionSection = ({ category, isOpen, onToggle, addToCart }) => {
    return (
        <div
            id={category.id}
            className={`accordion-section ${isOpen ? 'open' : ''}`}
        >
            <div className={`accordion-header ${isOpen ? 'active' : ''}`} onClick={onToggle}>
                <div className="accordion-title-wrapper accordion-banner-content">
                    <h2 className="accordion-title">{category.title}</h2>
                    <p className="accordion-desc">{category.description}</p>
                </div>
                <div className="accordion-icon accordion-arrow">
                    <FaChevronDown />
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="accordion-content"
                    >
                        <div className="products-grid-accordion">
                            {category.products.map((product) => (
                                <ProductCard key={product.id} product={product} categoryId={category.id} addToCart={addToCart} />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Helper to assign icons based on product ID prefix or category
const getProductIcon = (categoryId) => {
    switch (categoryId) {
        case 'kitchens': return <FaIndustry />;
        case 'housekeeping': return <FaBroom />;
        case 'laundry': return <FaPumpSoap />;
        case 'cip': return <FaShieldAlt />;
        default: return <FaSprayCan />;
    }
};

// Load all product images from src/assets (eagerly loaded to avoid async issues in rendering)
const productImages = import.meta.glob('/src/assets/products/**/*.{png,jpg,jpeg,svg,webp}', { eager: true });

const getProductImage = (dataPath) => {
    if (!dataPath) return null;

    // 1. Try exact match
    if (productImages[dataPath]) {
        return productImages[dataPath].default;
    }

    // 2. Try case-insensitive matching & extension agnostic matching
    // Extract "base path" without extension (e.g., .../k1)
    const normalize = (path) => path.toLowerCase().replace(/\.[^/.]+$/, "");
    const targetBase = normalize(dataPath);

    // Find a key in productImages that matches the base name
    const matchingKey = Object.keys(productImages).find(key => {
        return normalize(key) === targetBase;
    });

    return matchingKey ? productImages[matchingKey].default : null;
};

// --- DIRECT DOM ANIMATION HELPER ---
const triggerFlyAnimation = (sourceRect, imageSrc) => {
    // 1. Find Target
    const target = document.querySelector(".cart-floating-btn");
    console.log("[FLY] target", target);

    if (!target) {
        console.warn("[FLY] Target .cart-floating-btn not found");
        return;
    }

    // 2. Wrap creation in try-catch to ensure no crash
    try {
        const targetRect = target.getBoundingClientRect();

        // 3. Create Clone
        const clone = document.createElement("img");
        clone.src = imageSrc;
        clone.style.position = "fixed";
        clone.style.left = `${sourceRect.left}px`;
        clone.style.top = `${sourceRect.top}px`;
        clone.style.width = `${sourceRect.width}px`;
        clone.style.height = `${sourceRect.height}px`;
        clone.style.objectFit = "cover";
        clone.style.borderRadius = "14px";
        clone.style.zIndex = "999999";
        clone.style.pointerEvents = "none";
        clone.style.boxShadow = "0 10px 25px rgba(0,0,0,0.25)";
        clone.style.transition = "none"; // Disable CSS transitions to allow WAAPI

        // Fallback for missing image if src is empty/null
        if (!imageSrc) {
            clone.style.backgroundColor = "var(--color-primary)";
            clone.src = ""; // empty
        }

        document.body.appendChild(clone);

        // 4. Calculate Deltas (Center to Center)
        const sourceCenterX = sourceRect.left + sourceRect.width / 2;
        const sourceCenterY = sourceRect.top + sourceRect.height / 2;

        const targetCenterX = targetRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top + targetRect.height / 2;

        const deltaX = targetCenterX - sourceCenterX;
        const deltaY = targetCenterY - sourceCenterY;

        // 5. Animate
        const animation = clone.animate([
            { transform: "translate(0, 0) scale(1)", opacity: 1 },
            { transform: `translate(${deltaX}px, ${deltaY}px) scale(0.1)`, opacity: 0.5 } // Scale down to tiny
        ], {
            duration: 650,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards"
        });

        animation.onfinish = () => {
            if (clone.parentNode) {
                clone.parentNode.removeChild(clone);
            }
        };
    } catch (err) {
        console.error("[FLY] Animation failed", err);
    }
};

const ProductCard = ({ product, categoryId, addToCart }) => {
    const [imageError, setImageError] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    // Resolve the actual image URL from the glob import
    const imageSrc = getProductImage(product.image);

    const handleAddToCart = (e) => {
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);

        // --- TRIGGER ANIMATION ---
        console.log("[FLY] clicked", { id: product.id, name: product.name, img: imageSrc });

        const img = document.getElementById(`product-img-${product.id}`);
        // Fallback to button rect if image not found
        const sourceElement = img || e.currentTarget;
        const rect = sourceElement.getBoundingClientRect();

        triggerFlyAnimation(rect, imageSrc);
    };

    return (
        <div className="product-card">
            <div className="product-image-container">
                {imageSrc && !imageError ? (
                    <img
                        id={`product-img-${product.id}`} // Add ID for tracking
                        src={imageSrc}
                        alt={product.name}
                        className="product-image"
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <div className="product-image-placeholder">
                        {getProductIcon(categoryId)}
                    </div>
                )}
            </div>
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <Button
                    onClick={handleAddToCart}
                    variant={isAdded ? "success" : "outline"}
                    size="small"
                    className="btn-request-sample"
                    disabled={isAdded}
                    style={isAdded ? { backgroundColor: 'var(--color-success)', color: 'white', borderColor: 'transparent' } : {}}
                >
                    {isAdded ? (
                        <>
                            <span>تمت الإضافة</span> <FaHandSparkles style={{ marginRight: '5px' }} />
                        </>
                    ) : (
                        'طلب عينة'
                    )}
                </Button>
            </div>
        </div>
    );
};

export default Products;
