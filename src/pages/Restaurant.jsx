import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { restaurantMenu } from '../data/mockData';
import foodImage from '../assets/dine-in.JPG';

const Restaurant = () => {
    const [activeCategory, setActiveCategory] = useState('starters');

    return (
        <div className="page-restaurant">
            <Navbar />
            <div style={{ height: '60vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={foodImage} alt="Fine Dining" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '4rem', marginBottom: '1rem' }}>The Grand Kitchen</h1>
                    <p style={{ letterSpacing: '2px', fontSize: '1.2rem', textTransform: 'uppercase' }}>A Culinary Journey for the Senses</p>
                </div>
            </div>

            <div className="container section-padding">
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
                    {Object.keys(restaurantMenu).map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                padding: '10px 20px',
                                fontSize: '1.2rem',
                                fontFamily: 'var(--font-serif)',
                                cursor: 'pointer',
                                color: activeCategory === cat ? 'var(--color-accent)' : 'var(--color-primary)',
                                borderBottom: activeCategory === cat ? '2px solid var(--color-accent)' : '2px solid transparent',
                                textTransform: 'capitalize'
                            }}
                        >
                            {cat.replace(/([A-Z])/g, ' $1').trim()}
                        </button>
                    ))}
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {restaurantMenu[activeCategory].map(item => (
                        <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem', borderBottom: '1px dotted #ccc', paddingBottom: '1rem' }}>
                            <div>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>{item.name}</h3>
                                <p style={{ color: '#666', fontStyle: 'italic' }}>{item.description}</p>
                            </div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--color-accent)', fontSize: '1.2rem' }}>
                                {item.price}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Restaurant;
