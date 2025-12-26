import React from 'react';
import { motion } from 'framer-motion';

const ArtDeco = () => {
    return (
        <div className="deco-page" style={{
            minHeight: '100vh',
            background: '#111',
            color: '#d4af37',
            fontFamily: '"Cinzel", serif',
            overflow: 'hidden',
            position: 'relative'
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Limelight&display=swap');
        
        .deco-border {
           box-sizing: border-box;
           border: 2px solid #d4af37;
           position: relative;
        }
        .deco-border::before {
           content: '';
           position: absolute;
           top: 4px; left: 4px; right: 4px; bottom: 4px;
           border: 1px solid #d4af37;
        }

        .sunburst-bg {
           background: repeating-conic-gradient(
             from 0deg,
             #161616 0deg 10deg,
             #0f0f0f 10deg 20deg
           );
        }
      `}</style>

            <div className="sunburst-bg" style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.5 }}></div>

            <div className="content-container" style={{
                padding: '4rem',
                maxWidth: '1000px',
                margin: '0 auto',
                position: 'relative',
                zIndex: 1,
                textAlign: 'center'
            }}>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{ marginBottom: '4rem', borderBottom: '4px double #d4af37', display: 'inline-block', padding: '1rem 4rem' }}
                >
                    <h1 style={{ fontFamily: '"Limelight", cursive', fontSize: '5rem', textTransform: 'uppercase', letterSpacing: '0.5rem', margin: 0 }}>Art Deco</h1>
                    <span style={{ display: 'block', fontSize: '1.2rem', marginTop: '1rem', letterSpacing: '0.8rem' }}>1920 — 1940</span>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem' }}>
                    <motion.div
                        className="deco-border"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        style={{ height: '300px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <h3>Luxury</h3>
                    </motion.div>
                    <motion.div
                        className="deco-border"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        style={{ height: '400px', marginTop: '-50px', background: '#d4af37', color: '#111', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <div>
                            <h3 style={{ fontSize: '2rem', borderBottom: '2px solid #111', paddingBottom: '1rem' }}>Modernity</h3>
                            <p style={{ marginTop: '1rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Symmetry & Geometry</p>
                        </div>
                    </motion.div>
                    <motion.div
                        className="deco-border"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        style={{ height: '300px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <h3>Exuberance</h3>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ArtDeco;
