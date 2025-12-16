import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import lobbyImage from '../assets/lobby.png';

const About = () => {
    return (
        <div className="page-about">
            <Navbar />

            <div style={{ height: '50vh', backgroundColor: 'var(--color-surface-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem' }}>Our Story</h1>
                    <p style={{ marginTop: '1rem', letterSpacing: '1px' }}>A LEGACY OF HOSPITALITY</p>
                </div>
            </div>

            <div className="container section-padding">
                <div style={{ display: 'flex', gap: '4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-primary)' }}>Vision & Mission</h2>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555', marginBottom: '1.5rem' }}>
                            Established in 1985, Jayaram Hotels & Restobars began with a simple vision: to provide a home away from home with a touch of unmatched luxury. Over the decades, we have evolved into a symbol of elegance and authentic hospitality.
                        </p>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555' }}>
                            Our mission is to create unforgettable experiences for our guests by blending traditional warmth with modern comforts. We believe that true luxury lies in the details—the smile that greets you, the pristine comfort of your room, and the exquisite flavors on your plate.
                        </p>
                    </div>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <img src={lobbyImage} alt="Hotel Interior" style={{ width: '100%', borderRadius: '4px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                    </div>
                </div>

                <div style={{ marginTop: '5rem', textAlign: 'center' }}>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '3rem' }}>Our Values</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <div style={{ padding: '30px', backgroundColor: 'var(--color-surface)' }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>Excellence</h3>
                            <p>Striving for perfection in every service we provide.</p>
                        </div>
                        <div style={{ padding: '30px', backgroundColor: 'var(--color-surface)' }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>Authenticity</h3>
                            <p>Staying true to our roots and local culture.</p>
                        </div>
                        <div style={{ padding: '30px', backgroundColor: 'var(--color-surface)' }}>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>Guest First</h3>
                            <p>Your comfort is our absolute priority.</p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default About;
