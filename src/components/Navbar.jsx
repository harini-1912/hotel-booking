import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Force scrolled BG on internal pages if not Home or Hotels
    // Actually, we want transparent header on Home and Hotels (if hero present)
    // Let's stick to Home transparency. Hotels page uses primary color header, so transparent is weird unless we match color.
    // Actually, Hotels page has a 50vh header. So we can keep transparency logic but maybe force color change.
    // Simplification: Always transparent on top, solid when scrolled. But text color might need adjustment.

    const isTransparentCapable = ['/', '/restaurant', '/amenities', '/hotels', '/about'].includes(location.pathname);

    // For About/Hotels/Amenities we have a solid block header behind the navbar initially
    // So standard logic 'transparent at top' works fine, but text needs to be white.
    // My previous logic in other files set background colors for headers.

    const navBackground = isScrolled ? 'var(--color-bg)' : 'transparent';
    const navColor = isScrolled ? 'var(--color-text-main)' : 'var(--color-white)';
    const navShadow = isScrolled ? '0 4px 20px rgba(0,0,0,0.05)' : 'none';
    const logoColor = isMobileMenuOpen ? 'var(--color-text-main)' : navColor;

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Hotels & Residency', href: '/hotels' },
        { name: 'Restaurant', href: '/restaurant' },
        { name: 'Offers & Amenities', href: '/amenities' },
        { name: 'About Us', href: '/about' },
    ];

    return (
        <nav
            className="navbar"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1000,
                padding: '20px 0',
                backgroundColor: navBackground,
                boxShadow: navShadow,
                transition: 'all 0.4s ease',
                color: navColor,
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {/* Logo */}
                <Link to="/" style={{ zIndex: 1001 }}>
                    <h1 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.8rem',
                        letterSpacing: '2px',
                        fontWeight: 400,
                        textTransform: 'uppercase',
                        color: logoColor
                    }}>
                        Jayaram
                        <span style={{ fontSize: '0.8rem', display: 'block', letterSpacing: '4px', marginTop: '-5px', textAlign: 'center' }}>
                            Hotels
                        </span>
                    </h1>
                </Link>

                {/* Desktop Nav */}
                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link to={link.href} className="nav-link">
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="nav-actions">
                    {/* Only show button on desktop */}
                    <Link to="/hotels" className="desktop-only">
                        <button className="luxury-button" style={{
                            backgroundColor: 'var(--color-accent)',
                            color: 'var(--color-white)'
                        }}>
                            Book Your Stay
                        </button>
                    </Link>

                    <div className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X size={24} color="var(--color-text-main)" /> : <Menu size={24} />}
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.4 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '100%',
                            height: '100vh',
                            backgroundColor: 'var(--color-bg)',
                            zIndex: 1000,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <ul style={{ listStyle: 'none', textAlign: 'center', gap: '2rem', display: 'flex', flexDirection: 'column' }}>
                            {navLinks.map((link, idx) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                >
                                    <Link
                                        to={link.href}
                                        style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-primary)' }}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }
        
        .nav-link {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          color: currentColor;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -5px;
          left: 0;
          background-color: var(--color-accent);
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }

        .nav-actions {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }

        .mobile-toggle {
            display: none;
            cursor: pointer;
        }

        @media (max-width: 900px) {
            .nav-links {
                display: none;
            }
            .mobile-toggle {
                display: block;
            }
            .desktop-only {
                display: none;
            }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
