import React from 'react';
import { motion } from 'framer-motion';

const ArtNouveau = () => {
    return (
        <div className="nouveau-page" style={{
            minHeight: '100vh',
            background: '#f4f8e6',
            color: '#4a5d23',
            fontFamily: '"Playfair Display", serif',
            overflow: 'hidden',
            position: 'relative'
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');
        
        .vine-border {
             position: absolute;
             width: 100%;
             height: 100%;
             top: 0;
             left: 0;
             pointer-events: none;
             box-sizing: border-box;
             border: 20px solid #aebc84;
             border-radius: 50% 20% / 10% 40%;
             opacity: 0.3;
        }
      `}</style>

            {/* Decorative Vine Background Elements (Abstracted) */}
            <motion.div
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, ease: "easeInOut" }}
                style={{ position: 'absolute', top: '-10%', right: '-10%', width: '50vw', height: '50vw', opacity: 0.1 }}
            >
                <svg viewBox="0 0 100 100" fill="none" stroke="#4a5d23" strokeWidth="0.5">
                    <path d="M0 100 Q 50 50 100 0" />
                    <path d="M10 100 Q 60 40 90 0" />
                    <path d="M20 100 Q 70 30 80 0" />
                </svg>
            </motion.div>

            <div className="content-container" style={{ padding: '6rem', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: '6rem',
                        fontWeight: 'normal',
                        fontStyle: 'italic',
                        marginBottom: '2rem',
                        borderBottom: '2px solid #aebc84',
                        display: 'inline-block',
                        paddingRight: '4rem'
                    }}
                >
                    Art Nouveau
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}
                >
                    <div className="text-section">
                        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontFamily: 'serif' }}>The New Art (1890-1910)</h2>
                        <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                            Distinctive for its organic, asymmetrical lines and forms inspired by nature.
                            It embraced architecture, graphic art, interior design, and most of the decorative arts.
                        </p>
                        <p style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                            <i>"Art exists only for the sake of beauty."</i>
                        </p>
                    </div>

                    <div className="image-placeholder" style={{
                        height: '400px',
                        background: '#aebc84',
                        borderRadius: '200px 200px 0 0',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', bottom: 0, width: '100%', padding: '2rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)' }}>
                            <span style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Mucha Style</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="vine-border"></div>
        </div>
    );
};

export default ArtNouveau;
