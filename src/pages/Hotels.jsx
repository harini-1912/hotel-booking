import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RoomCard from '../components/RoomCard';
import { rooms } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, CreditCard } from 'lucide-react';

const Hotels = () => {
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [showPayment, setShowPayment] = useState(false);

    return (
        <div className="page-hotels">
            <Navbar />

            {/* Page Header */}
            <div style={{ height: '50vh', backgroundColor: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem' }}>Our Rooms & Suites</h1>
                    <p style={{ marginTop: '1rem', letterSpacing: '1px' }}>EXPERIENCE LUXURY LIKE NEVER BEFORE</p>
                </div>
            </div>

            <div className="container section-padding">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2.5rem' }}>
                    {rooms.map(room => (
                        <RoomCard key={room.id} room={room} onClick={() => setSelectedRoom(room)} />
                    ))}
                </div>
            </div>

            <Footer />

            {/* Room Detail Modal */}
            <AnimatePresence>
                {selectedRoom && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                            backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 2000,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
                        }}
                        onClick={() => setSelectedRoom(null)}
                    >
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            style={{
                                backgroundColor: 'white', maxWidth: '900px', width: '100%', maxHeight: '90vh',
                                overflowY: 'auto', borderRadius: '8px', overflow: 'hidden', position: 'relative'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedRoom(null)}
                                style={{ position: 'absolute', top: '20px', right: '20px', background: 'white', border: 'none', borderRadius: '50%', padding: '10px', cursor: 'pointer', zIndex: 10 }}
                            >
                                <X size={24} />
                            </button>

                            <div style={{ height: '400px' }}>
                                <img src={selectedRoom.image} alt={selectedRoom.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>

                            <div style={{ padding: '40px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
                                    <div>
                                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-primary)' }}>{selectedRoom.name}</h2>
                                        <p style={{ color: 'var(--color-accent)', fontSize: '1.2rem', fontWeight: 500 }}>{selectedRoom.price} <span style={{ fontSize: '0.9rem', color: '#666' }}>/ Night</span></p>
                                    </div>
                                    <button
                                        className="luxury-button"
                                        onClick={() => setShowPayment(true)}
                                    >
                                        Book Now
                                    </button>
                                </div>

                                <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: '#555', marginBottom: '2rem' }}>
                                    {selectedRoom.description}
                                </p>

                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '1rem' }}>Amenities</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                                    {selectedRoom.amenities.map(item => (
                                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#555' }}>
                                            <Check size={18} color="var(--color-accent)" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Payment Dummy Modal */}
            <AnimatePresence>
                {showPayment && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                            backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 3000,
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            style={{
                                backgroundColor: '#fff', width: '400px', padding: '30px', borderRadius: '10px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                            }}
                        >
                            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                                <h3 style={{ fontFamily: 'var(--font-sans)', color: '#333' }}>Secure Payment</h3>
                                <p style={{ fontSize: '0.9rem', color: '#666' }}>Completing booking for {selectedRoom?.name}</p>
                            </div>

                            <div style={{ border: '1px solid #eee', padding: '15px', borderRadius: '6px', marginBottom: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <span>Total Amount</span>
                                    <strong>{selectedRoom?.price}</strong>
                                </div>
                                <div style={{ fontSize: '0.8rem', color: '#888' }}>Includes taxes & fees</div>
                            </div>

                            <button className="luxury-button" style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }} onClick={() => { alert('Payment Successful!'); setShowPayment(false); setSelectedRoom(null); }}>
                                Pay Now
                            </button>
                            <button style={{ background: 'transparent', border: 'none', width: '100%', color: '#888', cursor: 'pointer' }} onClick={() => setShowPayment(false)}>
                                Cancel
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default Hotels;
