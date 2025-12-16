import React from 'react';
import { motion } from 'framer-motion';
import lobbyImage from '../assets/lobby side view.JPG';

const Intro = () => {
    return (
        <section className="section-padding" style={{ backgroundColor: 'var(--color-bg)' }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>

                {/* Text Content */}
                <motion.div
                    className="intro-text"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    style={{ flex: 1, minWidth: '300px' }}
                >
                    <h4 style={{
                        color: 'var(--color-accent)',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        fontSize: '0.9rem',
                        marginBottom: '1rem',
                        fontFamily: 'var(--font-sans)'
                    }}>
                        Welcome to Jayaram
                    </h4>
                    <h2 style={{
                        fontSize: '3rem',
                        color: 'var(--color-primary)',
                        marginBottom: '1.5rem'
                    }}>
                        A Sanctuary of<br /> <span style={{ fontStyle: 'italic' }}>Sophistication</span>
                    </h2>
                    <p style={{
                        color: 'var(--color-text-light)',
                        marginBottom: '1.5rem',
                        fontSize: '1.1rem'
                    }}>
                        Nestled in the city's most vibrant district, Jayaram Hotels & Restobars redefines the art of luxury living.
                        We blend contemporary elegance with timeless hospitality to create an experience that is both grand and intimate.
                    </p>
                    <p style={{
                        color: 'var(--color-text-light)',
                        marginBottom: '2rem',
                        fontSize: '1.1rem'
                    }}>
                        Whether you are here for business, leisure, or a culinary journey, our dedicated team ensures every moment is curated to perfection.
                    </p>

                    <button className="luxury-button" style={{
                        backgroundColor: 'transparent',
                        border: '1px solid var(--color-primary)',
                        color: 'var(--color-primary)'
                    }}>
                        Read Our Story
                    </button>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    className="intro-image"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    style={{ flex: 1, minWidth: '300px', position: 'relative' }}
                >
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                        <img
                            src={lobbyImage}
                            alt="Elegant Lobby"
                            style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                        {/* Gold Frame accent */}
                        <div style={{
                            position: 'absolute',
                            top: '20px',
                            left: '20px',
                            right: '-20px',
                            bottom: '-20px',
                            border: '2px solid var(--color-accent)', // We might need to adjust z-index or layout to prevent overflow causing scroll issues
                            zIndex: -1
                        }}></div>
                    </div>
                </motion.div>

            </div>

            <style>{`
        @media (max-width: 900px) {
            .container {
                flex-direction: column;
                gap: 2rem;
            }
            .intro-text h2 {
                fontSize: 2.2rem;
            }
        }
      `}</style>
        </section>
    );
};

export default Intro;
