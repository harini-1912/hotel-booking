import bedroom1 from '../assets/bedroom 1.JPG';
import bedroom2 from '../assets/bedroom 2.JPG';
import bedroom3 from '../assets/bedroom 3.JPG';
import balcony from '../assets/Balcony.JPG';
import clockImage from '../assets/Clock.JPG';
import bathroom from '../assets/bathroom.JPG';
import food1 from '../assets/food1.png';
import spot1 from '../assets/spot1.png';
import { Wifi, Car, Utensils, Coffee, Wind, CreditCard, Award, MapPin } from 'lucide-react';

export const rooms = [
    {
        id: 1,
        name: "Royal Suite",
        description: "Experience the ultimate luxury with our Royal Suite, featuring panoramic city views and a private jacuzzi.",
        price: "₹15,000",
        image: bedroom1, // Kept as bedroom for main view
        type: "Suite",
        amenities: ["King Bed", "City View", "Jacuzzi", "Free WiFi", "Breakfast Included"]
    },
    {
        id: 2,
        name: "Executive Deluxe",
        description: "Perfect for business travelers, offering a spacious work desk and high-speed internet.",
        price: "₹8,500",
        image: bedroom2,
        type: "Deluxe",
        amenities: ["Queen Bed", "Work Desk", "Free WiFi", "Coffee Maker"]
    },
    {
        id: 3,
        name: "Premium Room",
        description: "A blend of comfort and style, ideal for couples seeking a romantic getaway.",
        price: "₹6,500",
        image: bedroom3,
        type: "Premium",
        amenities: ["King Bed", "Garden View", "Free WiFi"]
    },
    {
        id: 4,
        name: "Family Suite",
        description: "Spacious accommodation for the whole family with separate living area.",
        price: "₹12,000",
        image: bedroom1,
        type: "Suite",
        amenities: ["2 Queen Beds", "Living Area", "Kitchenette", "Free WiFi"]
    },
    {
        id: 5,
        name: "Penthouse",
        description: "Top-floor exclusivity with private terrace access and personalized butler service.",
        price: "₹25,000",
        image: balcony, // Highlighting the terrace
        type: "Suite",
        amenities: ["King Bed", "Private Terrace", "Butler Service", "Free WiFi"]
    },
    {
        id: 6,
        name: "Standard Double",
        description: "Comfortable and affordable, perfect for short stays.",
        price: "₹4,500",
        image: bedroom3,
        type: "Standard",
        amenities: ["Double Bed", "Free WiFi", "TV"]
    },
    {
        id: 7,
        name: "Business Suite",
        description: "Tailored for productivity and relaxation.",
        price: "₹9,500",
        image: bedroom2, // Changed to bedroom2 for variety
        type: "Suite",
        amenities: ["King Bed", "Work Station", "Lounge Access", "Free WiFi"]
    }
];

export const amenities = [
    { icon: Wifi, name: "High-Speed Wi-Fi", description: "Stay connected seamlessly." },
    { icon: Car, name: "Valet Parking", description: "Secure and convenient." },
    { icon: Utensils, name: "Fine Dining", description: "Culinary delights 24/7." },
    { icon: Coffee, name: "Coffee Shop", description: "Premium brews and snacks." },
    { icon: Wind, name: "Central AC", description: "Climate controlled comfort." },
    { icon: Award, name: "Spa & Wellness", description: "Rejuvenate your senses." }
];

export const restaurantMenu = {
    starters: [
        { name: "Truffle Mushroom Bruschetta", description: "Grilled sourdough topped with wild mushrooms and truffle oil.", price: "₹450" },
        { name: "Spicy Prawn Skewers", description: "Marinated prawns grilled to perfection.", price: "₹650" },
    ],
    mainCourse: [
        { name: "Grilled Salmon", description: "Served with asparagus and lemon butter sauce.", price: "₹1,200" },
        { name: "Rack of Lamb", description: "Herb-crusted lamb chops with roasted potatoes.", price: "₹1,500" },
        { name: "Paneer Tikka Masala", description: "Cottage cheese simmered in a rich tomato gravy.", price: "₹550" },
    ],
    beverages: [
        { name: "Classic Mojito", description: "Rum, mint, lime, and soda.", price: "₹450" },
        { name: "Signature Iced Tea", description: "Lemon and peach infused tea.", price: "₹250" },
    ],
    desserts: [
        { name: "Chocolate Fondant", description: "Warm chocolate cake with a molten center.", price: "₹350" },
        { name: "Tiramisu", description: "Classic Italian coffee-flavored dessert.", price: "₹400" },
    ]
};

export const touristSpots = [
    {
        id: 1,
        name: "Ancient Temple",
        description: "A 1000-year-old architectural marvel.",
        image: clockImage
    },
    {
        id: 2,
        name: "City Museum",
        description: "Explore the rich history of the region.",
        image: spot1
    },
    {
        id: 3,
        name: "Botanical Gardens",
        description: "A lush green escape in the city center.",
        image: spot1
    },
    {
        id: 4,
        name: "Riverfront Walk",
        description: "Scenic walkway along the river.",
        image: spot1
    }
];
