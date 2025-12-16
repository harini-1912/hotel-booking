import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/hotel.JPG';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, ease: "easeOut" }}
                    src={heroImage}
                    alt="Luxury Hotel Exterior"
                />
                <div className="overlay"></div>
            </div>

            <div className="hero-content container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="tagline">Luxury • Comfort • Authentic Hospitality</h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <h1 className="title">Jayaram Hotels<br />& Restobars</h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <p className="description">
                        Experience the pinnacle of elegance and warmth in the heart of the city.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="cta-group"
                >
                    <button className="luxury-button">Check Availability</button>
                    <button className="luxury-button outline">View Suites</button>
                </motion.div>
            </div>

            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
                <span>Scroll to Explore</span>
                <ChevronDown size={20} />
            </motion.div>

            <style>{`
        .hero {
            position: relative;
            height: 100vh;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            color: var(--color-white);
            text-align: center;
        }

        .hero-background {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
        }

        .hero-background img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(
                to bottom,
                rgba(0,0,0,0.3) 0%,
                rgba(0,0,0,0.2) 50%,
                rgba(0,0,0,0.6) 100%
            );
        }

        .hero-content {
            z-index: 1;
            padding-top: 60px; /* Offset for navbar */
        }

        .tagline {
            font-family: var(--font-sans);
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 4px;
            margin-bottom: 1.5rem;
            font-weight: 500;
            color: var(--color-accent-light);
        }

        .title {
            font-family: var(--font-serif);
            font-size: 5rem;
            line-height: 1.1;
            margin-bottom: 1.5rem;
            font-weight: 400;
        }

        .description {
            font-family: var(--font-sans);
            font-size: 1.1rem;
            max-width: 600px;
            margin: 0 auto 2.5rem;
            opacity: 0.9;
            font-weight: 300;
        }

        .cta-group {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }

        .scroll-indicator {
            position: absolute;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%); /* Start centered, but animation overrides transform y */
            /* We need to be careful with transform in animation overwriting this center alignment if we use y only */
            /* Better to center with flex or left/margin */
            margin-left: -50px; /* Approximate half width */
            width: 100px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            font-family: var(--font-sans);
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
        }

        @media (max-width: 768px) {
            .title {
                font-size: 3rem;
            }
            .tagline {
                font-size: 0.75rem;
                letter-spacing: 2px;
            }
            .cta-group {
                flex-direction: column;
                align-items: center;
                gap: 1rem;
            }
            .hero-content {
                padding-left: var(--spacing-md);
                padding-right: var(--spacing-md);
            }
            
            /* Fix scroll indicator centering on mobile if margin approach fails */
             .scroll-indicator {
                 margin-left: 0;
                 left: 0; 
                 width: 100%;
             }
        }
      `}</style>
        </section>
    );
};

export default Hero;
