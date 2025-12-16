import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-surface-dark)', color: 'var(--color-white)', padding: '80px 0 40px' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>

                {/* Brand */}
                <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>Jayaram Hotels</h2>
                    <p style={{ color: '#aaa', lineHeight: '1.8' }}>
                        Experiencing luxury should be an everyday affair. We bring you the finest in hospitality.
                    </p>
                </div>

                {/* Contact */}
                <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Us</h4>
                    <p style={{ color: '#aaa', marginBottom: '0.5rem' }}>123 Luxury Avenue, Metropolis</p>
                    <p style={{ color: '#aaa', marginBottom: '0.5rem' }}>+1 (555) 123-4567</p>
                    <p style={{ color: '#aaa' }}>reservations@jayaramhotels.com</p>
                </div>

                {/* Links */}
                <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '1px' }}>Links</h4>
                    <ul style={{ listStyle: 'none', color: '#aaa' }}>
                        <li style={{ marginBottom: '0.8rem' }}><a href="#">Our Story</a></li>
                        <li style={{ marginBottom: '0.8rem' }}><a href="#">Rooms & Suites</a></li>
                        <li style={{ marginBottom: '0.8rem' }}><a href="#">Dining</a></li>
                        <li><a href="#">Wellness</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '1px' }}>Newsletter</h4>
                    <div style={{ display: 'flex', borderBottom: '1px solid #555', paddingBottom: '10px' }}>
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontFamily: 'var(--font-sans)' }}
                        />
                        <button style={{ background: 'transparent', border: 'none', color: 'var(--color-accent)', textTransform: 'uppercase', cursor: 'pointer' }}>
                            Join
                        </button>
                    </div>
                </div>

            </div>

            <div className="container" style={{ borderTop: '1px solid #444', marginTop: '60px', paddingTop: '30px', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
                &copy; {new Date().getFullYear()} Jayaram Hotels & Restobars. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
