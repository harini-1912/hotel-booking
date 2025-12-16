import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Footer from '../components/Footer';
import BookingWidget from '../components/BookingWidget';
import RoomCard from '../components/RoomCard';
import { rooms, touristSpots } from '../data/mockData';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="page-home">
            <Navbar />
            <Hero />

            <div className="container">
                <BookingWidget />
            </div>

            <Intro />

            {/* Featured Rooms */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-surface)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h4 style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Accommodation</h4>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-primary)' }}>Luxury Rooms & Suites</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                        {rooms.slice(0, 3).map(room => (
                            <RoomCard key={room.id} room={room} onClick={() => { }} />
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <a href="/hotels" className="luxury-button">View All Rooms</a>
                    </div>
                </div>
            </section>

            {/* Offers & Amenities Teaser */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-primary)', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-accent)' }}>Exclusive Offers</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.1rem', opacity: 0.9 }}>
                        Unlock special seasonal deals and enjoy premium amenities when you book directly with us.
                    </p>
                    <button className="luxury-button" style={{ backgroundColor: 'white', color: 'var(--color-primary)' }}>View Offers</button>
                </div>
            </section>

            {/* Tourist Spots */}
            <section className="section-padding">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h4 style={{ color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Explore</h4>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-primary)' }}>Nearby Attractions</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {touristSpots.map(spot => (
                            <motion.div
                                key={spot.id}
                                style={{ position: 'relative', height: '300px', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}
                                whileHover={{ scale: 1.02 }}
                            >
                                <img src={spot.image} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    width: '100%',
                                    padding: '20px',
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                                    color: 'white'
                                }}>
                                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>{spot.name}</h3>
                                    <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{spot.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section style={{ padding: '80px 0', backgroundColor: 'var(--color-accent-light)', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>Ready for an Unforgettable Stay?</h2>
                    <button className="luxury-button" style={{ backgroundColor: 'var(--color-primary)', marginTop: '1rem' }}>Book Now</button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
