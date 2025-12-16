import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const RoomCard = ({ room, onClick }) => {
    return (
        <motion.div
            className="room-card"
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
                backgroundColor: 'var(--color-white)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                cursor: 'pointer',
                overflow: 'hidden'
            }}
            onClick={onClick}
        >
            <div style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
                <img
                    src={room.image}
                    alt={room.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    className="room-img"
                />
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '0',
                    backgroundColor: 'var(--color-accent)',
                    color: 'white',
                    padding: '5px 15px',
                    fontSize: '0.9rem',
                    fontWeight: 500
                }}>
                    {room.price} / Night
                </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                    {room.name}
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#666', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                    {room.description.length > 80 ? room.description.substring(0, 80) + '...' : room.description}
                </p>
                <button className="luxury-button outline" style={{ width: '100%', justifyContent: 'center', borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}>
                    View Details
                </button>
            </div>
            <style>{`
                .room-card:hover .room-img {
                    transform: scale(1.1);
                }
                .room-card:hover .luxury-button.outline {
                    background-color: var(--color-accent);
                    color: white;
                }
            `}</style>
        </motion.div>
    );
};

export default RoomCard;
