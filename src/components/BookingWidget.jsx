import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BookingWidget = () => {
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(1);

    return (
        <motion.div
            className="booking-widget"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            style={{
                position: 'relative',
                zIndex: 10,
                backgroundColor: 'var(--color-surface)',
                padding: '2rem',
                marginTop: '-50px', // Overlap hero
                maxWidth: '1100px',
                marginLeft: 'auto',
                marginRight: 'auto',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'end',
                flexWrap: 'wrap',
                borderRadius: '4px' // Subtle rounding
            }}
        >
            <div className="input-group" style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Check In</label>
                <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', fontFamily: 'var(--font-sans)', outline: 'none' }}
                />
            </div>

            <div className="input-group" style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Check Out</label>
                <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', fontFamily: 'var(--font-sans)', outline: 'none' }}
                />
            </div>

            <div className="input-group" style={{ flex: 1, minWidth: '150px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Guests</label>
                <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    style={{ width: '100%', padding: '11px', border: '1px solid #ddd', fontFamily: 'var(--font-sans)', outline: 'none', backgroundColor: 'white' }}
                >
                    {[1, 2, 3, 4, 5, 6].map(num => <option key={num} value={num}>{num} Guests</option>)}
                </select>
            </div>

            <button className="luxury-button" style={{ height: '46px', flex: 1, minWidth: '150px', justifyContent: 'center' }}>
                Book Now
            </button>
        </motion.div>
    );
};

export default BookingWidget;
