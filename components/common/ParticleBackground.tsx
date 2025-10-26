
import React from 'react';

const ParticleBackground: React.FC = () => {
    const particles = Array.from({ length: 50 });

    return (
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <style>
                {`
                .particle {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.2);
                    animation: float 20s infinite linear;
                }
                @keyframes float {
                    0% { transform: translateY(100vh) scale(1); opacity: 1; }
                    100% { transform: translateY(-10vh) scale(0); opacity: 0; }
                }
                `}
            </style>
            {particles.map((_, i) => {
                const size = Math.random() * 2 + 1;
                const style = {
                    width: `${size}px`,
                    height: `${size}px`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 20}s`,
                    animationDuration: `${Math.random() * 15 + 10}s`,
                };
                return <div key={i} className="particle" style={style}></div>;
            })}
        </div>
    );
};

export default ParticleBackground;
