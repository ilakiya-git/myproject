import React from 'react';

const AnimatedBackground = () => {
    return (
        <div className="animated-bg">
            <div className="floating-shapes">
                <div className="shape"></div>
                <div className="shape"></div>
                <div className="shape"></div>
                <div className="shape"></div>
                <div className="shape"></div>
                <div className="shape"></div>
            </div>
            <div className="particles">
                {[...Array(50)].map((_, i) => (
                    <div 
                        key={i} 
                        className="particle" 
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 15}s`
                        }}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default AnimatedBackground;