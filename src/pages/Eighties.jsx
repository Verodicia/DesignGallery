import React from 'react';
import { motion } from 'framer-motion';

const Eighties = () => {
    return (
        <div className="eighties-page" style={{
            minHeight: '100vh',
            background: '#2b213a',
            color: '#fff',
            fontFamily: '"Press Start 2P", cursive',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Permanent+Marker&display=swap');
        .grid-floor {
          position: absolute;
          bottom: 0;
          width: 200%;
          height: 100vh;
          left: -50%;
          background: 
            linear-gradient(transparent 0%, #ff00ff 2px, transparent 3px),
            linear-gradient(90deg, transparent 0%, #00ffff 2px, transparent 3px);
          background-size: 50px 50px;
          transform: perspective(500px) rotateX(60deg) translateY(200px) translateZ(-200px);
          opacity: 0.5;
          animation: gridMove 2s infinite linear;
        }
        @keyframes gridMove {
          0% { transform: perspective(500px) rotateX(60deg) translateY(200px) translateZ(-200px); }
          100% { transform: perspective(500px) rotateX(60deg) translateY(250px) translateZ(-200px); }
        }
      `}</style>

            <div className="grid-floor"></div>

            {/* Memphis Shapes */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', top: '10%', right: '10%', width: 0, height: 0, borderLeft: '50px solid transparent', borderRight: '50px solid transparent', borderBottom: '100px solid yellow' }}
            />
            <motion.div
                animate={{ x: [0, 50, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ position: 'absolute', top: '20%', left: '10%', width: '100px', height: '10px', background: '#00ffff', boxShadow: '0 20px 0 #00ffff, 0 40px 0 #00ffff' }}
            />

            <div style={{ position: 'relative', zIndex: 10, padding: '4rem', textAlign: 'center' }}>
                <h1 style={{
                    fontFamily: '"Permanent Marker", cursive',
                    fontSize: '6rem',
                    color: '#ff00ff',
                    textShadow: '5px 5px 0px #00ffff',
                    transform: 'skewY(-10deg)',
                    marginTop: '2rem'
                }}>
                    TOTALLY<br />80s
                </h1>
                <div style={{ marginTop: '4rem', background: '#000', padding: '1rem', border: '2px solid #fff', display: 'inline-block', boxShadow: '10px 10px 0 rgba(255,255,255,0.5)' }}>
                    <p style={{ lineHeight: '1.5', fontSize: '0.8rem' }}>MEMPHIS GROUP. NEON. SYNTHWAVE.</p>
                </div>
            </div>
        </div>
    );
};

export default Eighties;
