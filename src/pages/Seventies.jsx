import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Seventies = () => {
    const [mode, setMode] = useState('day'); // 'day' (Rec Room) or 'night' (Disco)

    const toggleMode = () => setMode(mode === 'day' ? 'night' : 'day');

    // Palette from reference image
    const colors = {
        brown: '#3E2723',
        red: '#D32F2F',
        orange: '#F57C00',
        yellow: '#FBC02D',
        cream: '#FFF9C4'
    };

    return (
        <div className="seventies-page" style={{
            minHeight: '100vh',
            background: mode === 'day' ? '#4E342E' : '#1a0033',
            color: mode === 'day' ? '#ffcc00' : '#fff',
            fontFamily: '"Shrikhand", cursive',
            overflow: 'hidden',
            position: 'relative',
            transition: 'background 1s ease',
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Shrikhand&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&display=swap');
        
        .retro-title {
            font-size: 8rem;
            line-height: 1;
            color: #D84315; /* Deep Orange Fill */
            -webkit-text-stroke: 4px #FFF9C4; /* Cream Outline */
            text-shadow: 
                6px 6px 0px #3E2723, /* Dark Brown Shadow */
                -2px -2px 0px #FFF9C4; /* Slight highlight */
            position: relative;
            z-index: 20;
            transform: rotate(-5deg);
        }

        .stripe-container {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10;
            pointer-events: none;
            opacity: 0.9;
        }

        .wood-texture {
            background-color: #4E342E;
            background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%233e2723' fill-opacity='0.1' fill-rule='evenodd'/%3E");
        }
      `}</style>

            {/* Background Texture for Day Mode */}
            <div
                className={mode === 'day' ? 'wood-texture' : ''}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transition: 'all 1s' }}
            />

            {/* Retro Stripe (Day Mode Only) */}
            <AnimatePresence>
                {mode === 'day' && (
                    <motion.div
                        className="stripe-container"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 1, ease: 'circOut' }}
                    >
                        <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                            <defs>
                                <filter id="grain">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" />
                                    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.05 0" />
                                </filter>
                            </defs>

                            {/* The Stripe Group */}
                            <g transform="translate(0, 100) rotate(-10 720 400)">
                                {/* Layered paths for the stripe bands */}
                                {/* Brown */}
                                <path d="M-100,200 C400,200 600,600 1600,600" fill="none" stroke={colors.brown} strokeWidth="180" />
                                {/* Red */}
                                <path d="M-100,200 C400,200 600,600 1600,600" fill="none" stroke={colors.red} strokeWidth="140" />
                                {/* Orange */}
                                <path d="M-100,200 C400,200 600,600 1600,600" fill="none" stroke={colors.orange} strokeWidth="100" />
                                {/* Yellow */}
                                <path d="M-100,200 C400,200 600,600 1600,600" fill="none" stroke={colors.yellow} strokeWidth="60" />
                                {/* Cream */}
                                <path d="M-100,200 C400,200 600,600 1600,600" fill="none" stroke={colors.cream} strokeWidth="20" />
                            </g>

                            {/* Grain overlay */}
                            <rect width="100%" height="100%" filter="url(#grain)" opacity="0.4" />
                        </svg>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Disco Mode Elements (Unchanged) */}
            <AnimatePresence>
                {mode === 'night' && (
                    <>
                        {/* ... (Keeping previous disco logic implicitly by creating fresh elements here) ... */}
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 0%, #ff00ff, transparent 70%)', opacity: 0.3 }} />
                        <motion.div initial={{ y: -200 }} animate={{ y: 0 }} exit={{ y: -200 }} style={{ position: 'absolute', left: '50%', marginLeft: '-75px', width: '150px', height: '150px', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, #fff, #aaa)', boxShadow: '0 0 60px white', zIndex: 10 }} />
                    </>
                )}
            </AnimatePresence>


            <div style={{ position: 'relative', zIndex: 20, height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

                <motion.h1
                    layout
                    className={mode === 'day' ? 'retro-title' : ''}
                    style={mode === 'night' ? {
                        fontSize: '8rem', color: '#fff', textShadow: '0 0 20px #ff00ff'
                    } : {}}
                >
                    197{mode === 'day' ? '5' : '9'}
                </motion.h1>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <p style={{ fontFamily: '"Abril Fatface", cursive', fontSize: '2rem', color: mode === 'day' ? '#FFF9C4' : '#00ffff', textShadow: '2px 2px 0 #3E2723' }}>
                        {mode === 'day' ? 'Super Sounds of the 70s' : 'Studio Sparkle'}
                    </p>
                </div>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleMode}
                    style={{
                        marginTop: '4rem',
                        padding: '1rem 3rem',
                        fontSize: '1.5rem',
                        fontFamily: 'inherit',
                        border: 'none',
                        background: mode === 'day' ? '#FBC02D' : '#ff00ff',
                        color: mode === 'day' ? '#3E2723' : '#fff',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                        fontWeight: 'bold'
                    }}
                >
                    {mode === 'day' ? 'Hit the Lights' : 'Chill Out'}
                </motion.button>

            </div>
        </div>
    );
};

export default Seventies;
