import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/components/Button.css';
import { FaSpinner } from 'react-icons/fa';

const Button = ({
    children,
    to,
    variant = 'primary', // primary, secondary, outline, glass, ghost
    size = 'medium',     // small, medium, large
    onClick,
    type = 'button',
    className = '',
    isLoading = false,
    disabled = false,
    icon = null,
    iconPosition = 'left'
}) => {
    const btnClass = `btn btn-${variant} btn-${size} ${isLoading ? 'btn-loading' : ''} ${className}`;

    // Content with Icon logic
    const content = (
        <>
            {isLoading && <FaSpinner className="spinner-icon" />}
            {!isLoading && icon && iconPosition === 'left' && <span className="btn-icon-left">{icon}</span>}
            <span className="btn-text">{children}</span>
            {!isLoading && icon && iconPosition === 'right' && <span className="btn-icon-right">{icon}</span>}
        </>
    );

    const MotionLink = motion.create(Link);
    const MotionButton = motion.button;

    if (to && !disabled) {
        return (
            <MotionLink
                to={to}
                className={btnClass}
                whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.1)" }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2 }}
            >
                {content}
            </MotionLink>
        );
    }

    return (
        <MotionButton
            type={type}
            className={btnClass}
            onClick={onClick}
            disabled={disabled || isLoading}
            whileHover={{ scale: 1.05, boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.1)" }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
        >
            {content}
        </MotionButton>
    );
};

export default Button;
