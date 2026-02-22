import React, { useEffect, useState } from 'react';
import '../styles/components/SplashScreen.css';
import logo from '../assets/logo_header.png'; // Using the latest logo

const SplashScreen = ({ onFinish }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Show for 3 seconds then fade out
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onFinish, 800); // Wait for transition to finish
        }, 2500);

        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className={`logo-container ${!isVisible ? 'hidden' : ''}`}>
            <img src={logo} alt="Solution Select Logo" />
        </div>
    );
};

export default SplashScreen;
