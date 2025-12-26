import React from 'react';
import { motion } from 'framer-motion';

const Nineties = () => {
    return (
        <div className="nineties-page" style={{
            minHeight: '100vh',
            background: '#c0c0c0',
            color: '#000',
            fontFamily: '"Times New Roman", Times, serif',
            borderLeft: '4px solid white',
            borderTop: '4px solid white',
            borderRight: '4px solid #404040',
            borderBottom: '4px solid #404040'
        }}>
            <style>{`
         .win95-window {
            background: #c0c0c0;
            border: 2px solid;
            border-color: #fff #808080 #808080 #fff;
            box-shadow: 1px 1px 0 #000;
            padding: 2px;
         }
         .title-bar {
            background: #000080;
            color: white;
            padding: 2px 4px;
            font-weight: bold;
            font-size: 14px;
            display: flex;
            justify-content: space-between;
         }
      `}</style>

            <div style={{ padding: '2rem' }}>
                <marquee scrollamount="10" bgcolor="#ffff00" style={{ fontSize: '2rem', fontFamily: 'Courier', border: '1px solid black' }}>
                    *** WELCOME TO THE WORLD WIDE WEB *** UNDER CONSTRUCTION ***
                </marquee>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    <motion.div
                        className="win95-window"
                        drag
                        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    >
                        <div className="title-bar">
                            <span>My_Grunge_Band.txt</span>
                            <button style={{ height: '16px', wihdt: '16px', background: '#c0c0c0', border: '1px outset #fff', fontSize: '10px', lineHeight: '10px' }}>X</button>
                        </div>
                        <div style={{ padding: '1rem', background: '#fff', height: '200px', overflowY: 'scroll' }}>
                            <h1>THE 90s</h1>
                            <p>Anti-design. Raygun Magazine. David Carson.</p>
                            <p>Distressed typography and layered textures.</p>
                            <hr />
                            <img src="https://placehold.co/100x50/red/black?text=BUY+NOW" alt="ad" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, rotate: [-2, 2, -2] }}
                        transition={{ duration: 0.2, repeat: Infinity }}
                        style={{ background: '#000', color: '#fff', padding: '1rem', fontFamily: 'Courier New', transform: 'rotate(2deg)' }}
                    >
                        <h2 style={{ textDecoration: 'underline' }}>GRUNGE</h2>
                        <p>Dirty textures.</p>
                        <p>Blurry photos.</p>
                        <p>Chaotic layouts.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Nineties;
