import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

const Navigation = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    if (isHome) return null;

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            style={{
                position: 'fixed',
                bottom: '2rem',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 1000
            }}
        >
            <Link to="/" style={{ textDecoration: 'none' }}>
                <motion.div
                    whileHover={{ scale: 1.1, backgroundColor: '#fff', color: '#000' }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        padding: '1rem',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(255,255,255,0.2)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                >
                    <Home size={24} />
                </motion.div>
            </Link>
        </motion.div>
    );
};

export default Navigation;
