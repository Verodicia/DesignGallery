import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const eras = [
    { id: 'nouveau', name: 'Art Nouveau', year: '1890-1910', color: '#556b2f' },
    { id: 'mackintosh', name: 'Mackintosh', year: '1890-1920', color: '#d32f2f' },
    { id: 'deco', name: 'Art Deco', year: '1920-1940', color: '#ffd700' },
    { id: '70s', name: 'The 70s', year: '1970-1979', color: '#d2691e' },
    { id: '80s', name: 'The 80s', year: '1980-1989', color: '#ff00ff' },
    { id: '90s', name: 'The 90s', year: '1990-1999', color: '#8b0000' },
    { id: 'futurism', name: 'Millennial Futurism', year: '2000-2010', color: '#00ced1' },
];

const Landing = () => {
    return (
        <div style={{
            height: '100vh',
            width: '100vw',
            backgroundColor: '#050505',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
            color: 'white',
            fontFamily: '"Helvetica Neue", sans-serif'
        }}>
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{ marginBottom: '4rem', textAlign: 'center', zIndex: 10 }}
            >
                <h1 style={{ fontSize: '3rem', fontWeight: 100, letterSpacing: '0.5rem', textTransform: 'uppercase' }}>
                    Design Gallery
                </h1>
                <p style={{ opacity: 0.5, letterSpacing: '0.2rem', marginTop: '1rem' }}>A Chronology of Aesthetics</p>
            </motion.div>

            <div style={{
                display: 'flex',
                gap: '2rem',
                padding: '0 4rem',
                overflowX: 'auto',
                width: '100%',
                alignItems: 'center',
                height: '60vh',
                scrollbarWidth: 'none', // FireFox
                msOverflowStyle: 'none',  // IE 10+
            }}
                className="noscroll"
            >
                {eras.map((era, index) => (
                    <Link key={era.id} to={`/${era.id}`} style={{ textDecoration: 'none' }}>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -10 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, type: 'spring' }}
                            style={{
                                width: '300px',
                                height: '400px',
                                backgroundColor: '#1a1a1a',
                                border: `1px solid ${era.color}`,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-end',
                                padding: '2rem',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Abstract element representing the style */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                background: `linear-gradient(to bottom, transparent 50%, ${era.color}22)`,
                                zIndex: 0
                            }} />

                            <div style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                backgroundColor: era.color,
                                filter: 'blur(40px)',
                                position: 'absolute',
                                top: '20%',
                                left: '20%',
                                opacity: 0.4
                            }} />

                            <div style={{ zIndex: 1, borderTop: `1px solid ${era.color}`, paddingTop: '1rem' }}>
                                <h2 style={{ fontSize: '1.5rem', color: era.color, marginBottom: '0.5rem' }}>{era.name}</h2>
                                <span style={{ fontSize: '0.8rem', opacity: 0.6, color: '#fff' }}>{era.year}</span>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
            <style>{`
        .noscroll::-webkit-scrollbar { 
            display: none; 
        }
      `}</style>
        </div>
    );
};

export default Landing;
