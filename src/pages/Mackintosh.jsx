import React from 'react';
import { motion } from 'framer-motion';

const Mackintosh = () => {
    return (
        <div className="mackintosh-page" style={{
            minHeight: '100vh',
            background: '#f8f8f8',
            color: '#111',
            fontFamily: '"Oswald", sans-serif',
            position: 'relative',
            padding: '2rem'
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;600&display=swap');
        .grid-lines {
           position: absolute;
           top: 0; left: 0; right: 0; bottom: 0;
           background-image: 
             linear-gradient(to right, #111 1px, transparent 1px),
             linear-gradient(to bottom, #111 1px, transparent 1px);
           background-size: 50% 100vh;
           opacity: 0.1;
           pointer-events: none;
        }
        .rose-motif {
           width: 40px;
           height: 40px;
           background: #d32f2f;
           border-radius: 50% 50% 0 50%;
           transform: rotate(45deg);
        }
      `}</style>

            <div className="grid-lines"></div>

            <div style={{
                border: '4px solid #111',
                height: 'calc(100vh - 4rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
            }}>
                <header style={{ padding: '3rem', borderBottom: '2px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <motion.h1
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        style={{ fontSize: '4rem', textTransform: 'uppercase', letterSpacing: '10px', fontWeight: 300, margin: 0 }}
                    >
                        The Glasgow<br /><span style={{ fontWeight: 600 }}>Style</span>
                    </motion.h1>
                    <div className="rose-motif"></div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr', height: '100%' }}>
                    <div style={{ padding: '3rem' }}>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            style={{ fontSize: '1.5rem', lineHeight: 2, maxWidth: '400px' }}
                        >
                            Functionalism meets Symbolism. Long vertical lines. Minimalist curves.
                        </motion.p>
                    </div>
                    <div style={{ background: '#111' }}></div>
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: '100%' }}
                            transition={{ duration: 1.5, ease: 'circOut' }}
                            style={{ width: '20px', background: '#111', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Mackintosh;
