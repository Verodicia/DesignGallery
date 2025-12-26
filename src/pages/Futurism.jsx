import React from 'react';
import { motion } from 'framer-motion';

const Futurism = () => {
    return (
        <div className="futurism-page" style={{
            minHeight: '100vh',
            background: '#0a0a0a',
            color: '#c0c0c0',
            fontFamily: '"Orbitron", "Courier New", monospace',
            position: 'relative',
            overflow: 'hidden',
            borderTop: '5px solid #00ff00',
            borderBottom: '5px solid #00ff00'
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
        
        .matrix-bg {
            background-image: linear-gradient(0deg, transparent 24%, rgba(0, 255, 0, .05) 25%, rgba(0, 255, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, .05) 75%, rgba(0, 255, 0, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 0, .05) 25%, rgba(0, 255, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 0, .05) 75%, rgba(0, 255, 0, .05) 76%, transparent 77%, transparent);
            background-size: 50px 50px;
        }

        .chrome-text {
            background: linear-gradient(to bottom, #eeeeee 0%, #cccccc 50%, #888888 51%, #ffffff 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
            font-weight: 900;
        }
        
        .pill-button {
           background: linear-gradient(135deg, #aaffaa 0%, #00ff00 50%, #004400 100%);
           border: 2px solid #fff;
           border-radius: 999px;
           color: #000;
           font-weight: bold;
           text-transform: uppercase;
           box-shadow: 0 0 10px #00ff00;
           cursor: pointer;
        }

        .scanner-line {
            width: 100%;
            height: 2px;
            background: #00ff00;
            box-shadow: 0 0 10px #00ff00;
            position: absolute;
            top: 0;
            left: 0;
            opacity: 0.5;
        }
      `}</style>

            <div className="matrix-bg" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}></div>

            <motion.div
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="scanner-line"
            />

            {/* Floating 3D Primitive placeholder */}
            <motion.div
                animate={{ rotate: 360, rotateX: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{
                    position: 'absolute',
                    top: '20%',
                    right: '15%',
                    width: '200px',
                    height: '200px',
                    border: '2px solid #00ff00',
                    borderRadius: '50%',
                    boxShadow: '0 0 20px #00ff00',
                    opacity: 0.3
                }}
            />

            <div style={{ position: 'relative', zIndex: 1, padding: '4rem', display: 'flex', flexDirection: 'column', height: '100vh', justifyContent: 'center' }}>

                <div style={{ position: 'absolute', top: '2rem', right: '2rem', border: '1px solid #00ff00', padding: '0.5rem', color: '#00ff00', fontSize: '0.8rem' }}>
                    STATUS: Y2K COMPLIANT
                </div>

                <motion.h1
                    initial={{ scale: 2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="chrome-text"
                    style={{ fontSize: '8rem', letterSpacing: '-5px', margin: 0, lineHeight: 0.9 }}
                >
                    YEAR<br />1999
                </motion.h1>

                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    style={{ marginTop: '2rem', maxWidth: '600px' }}
                >
                    <p style={{ color: '#00ff00', fontSize: '1.2rem', marginBottom: '1rem' }}>
                        {">"} INITIALIZING MILLENNIUM PROTOCOLS...
                    </p>
                    <p style={{ lineHeight: '1.5', fontFamily: 'Arial, sans-serif' }}>
                        The dawn of the digital age. Chrome interfaces, optimistic futurism, and the anxiety of the new millennium.
                        <br /><br />
                        <i>Loading cultural assets: The Matrix, Napster, Dial-up Internet, Dreamcast.</i>
                    </p>
                </motion.div>

                <div style={{ marginTop: '4rem', display: 'flex', gap: '2rem' }}>
                    <button className="pill-button" style={{ padding: '1rem 3rem' }}>ENTER SYSTEM</button>
                    <div style={{ border: '1px solid #fff', padding: '1rem', color: '#fff', borderRadius: '5px' }}>
                        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>MUSIC PLAYER</span><br />
                        <marquee scrollamount="5" style={{ width: '150px' }}>Sandstorm - Darude.mp3</marquee>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Futurism;
