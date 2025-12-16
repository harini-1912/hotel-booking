import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { amenities } from '../data/mockData';

const Amenities = () => {
    return (
        <div className="page-amenities">
            <Navbar />
            <div style={{ height: '50vh', backgroundColor: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem' }}>Offers & Amenities</h1>
                    <p style={{ marginTop: '1rem', letterSpacing: '1px' }}>ELEVATING YOUR EXPERIENCE</p>
                </div>
            </div>

            <div className="container section-padding">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}>
                    {amenities.map(amenity => (
                        <div key={amenity.name} style={{ textAlign: 'center', padding: '40px 20px', border: '1px solid #eee', transition: 'all 0.3s' }} className="amenity-card">
                            <amenity.icon size={48} color="var(--color-accent)" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '1rem' }}>{amenity.name}</h3>
                            <p style={{ color: '#666' }}>{amenity.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Seasonal Offfers */}
            <div style={{ backgroundColor: '#f9f9f9', padding: '100px 0' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>Seasonal Offers</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                        <div style={{ backgroundColor: 'white', padding: '40px', display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '4px solid var(--color-accent)' }}>
                            <span style={{ color: 'var(--color-accent)', fontWeight: 600, textTransform: 'uppercase' }}>Winter Special</span>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem' }}>Stay 3 Nights, Pay for 2</h3>
                            <p style={{ color: '#666' }}>Enjoy an extended luxury vacation this winter. Book 3 nights in any Suite and the third night is on us.</p>
                            <button className="luxury-button outline" style={{ alignSelf: 'start', marginTop: '1rem', color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}>Book Offer</button>
                        </div>
                        <div style={{ backgroundColor: 'white', padding: '40px', display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '4px solid var(--color-accent)' }}>
                            <span style={{ color: 'var(--color-accent)', fontWeight: 600, textTransform: 'uppercase' }}>Dining</span>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem' }}>Romantic Dinner Package</h3>
                            <p style={{ color: '#666' }}>Includes a 5-course candlelight dinner at our rooftop restaurant and a bottle of premium wine.</p>
                            <button className="luxury-button outline" style={{ alignSelf: 'start', marginTop: '1rem', color: 'var(--color-primary)', borderColor: 'var(--color-primary)' }}>Book Offer</button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Amenities;
