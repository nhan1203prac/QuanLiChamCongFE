import React from 'react';
import './style.css';

interface HeroHeaderProps {
    title: string;
    subtitle: string;
    icon?: React.ReactNode;
    image?: string;
    gradient?: string;
}

const HeroHeader: React.FC<HeroHeaderProps> = ({
    title,
    subtitle,
    icon,
    image,
    gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
}) => {
    return (
        <div className="hero-header" style={{ background: gradient }}>
            <div className="hero-content">
                <div className="hero-text">
                    <h1 className="hero-title">{title}</h1>
                    <p className="hero-subtitle">{subtitle}</p>
                </div>
            </div>
            {(icon || image) && (
                <div className="hero-mascot">
                    {image ? <img src={image} alt="Mascot" className="mascot-image" /> : icon}
                </div>
            )}
            <div className="hero-decoration">
                <div className="floating-circle circle-1"></div>
                <div className="floating-circle circle-2"></div>
                <div className="floating-circle circle-3"></div>
            </div>
        </div>
    );
};

export default HeroHeader;
