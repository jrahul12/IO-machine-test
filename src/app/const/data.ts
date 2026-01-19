import { Imovie, Iproduct, Istd, Itodo } from "../model/data";

export const movies: Imovie[] = [

    {
        id: 'm3',
        title: 'Avengers: Endgame',
        rating: 8.4,
        description: 'The Avengers assemble one final time to undo Thanos’ destruction and restore balance to the universe.',
        imgUrl: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg'
    },
    {
        id: 'm4',
        title: 'Joker',
        rating: 8.5,
        description: 'A failed comedian descends into madness and becomes Gotham’s most notorious criminal.',
        imgUrl: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg'
    },
    {
        id: 'm5',
        title: 'The Dark Knight',
        rating: 9.0,
        description: 'Batman faces the Joker, a criminal mastermind who plunges Gotham City into chaos.',
        imgUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg'
    },
    {
        id: 'm6',
        title: 'RRR',
        rating: 8.0,
        description: 'A fictional story about two legendary Indian revolutionaries and their journey before independence.',
        imgUrl: 'https://image.tmdb.org/t/p/w500/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg'
    }
];


export const students: Istd[] = [
    {
        id: 's1',
        name: 'Rahul Jadhav',
        age: 22,
        course: 'Angular',
        marks: 78,
        city: 'Pune'
    },
    {
        id: 's2',
        name: 'Amit Sharma',
        age: 21,
        course: 'React',
        marks: 85,
        city: 'Mumbai'
    },
    {
        id: 's3',
        name: 'Neha Patil',
        age: 23,
        course: 'Java',
        marks: 72,
        city: 'Nashik'
    },
    {
        id: 's4',
        name: 'Priya Verma',
        age: 20,
        course: 'Python',
        marks: 90,
        city: 'Nagpur'
    },
    {
        id: 's5',
        name: 'Rohit Singh',
        age: 24,
        course: 'Node.js',
        marks: 68,
        city: 'Delhi'
    }
];


export const todos: Itodo[] = [
    { id: 't1', title: 'Learn Angular Components' },
    { id: 't2', title: 'Practice TypeScript' },
    { id: 't3', title: 'Build Todo App UI' },
    { id: 't4', title: 'Integrate API' },
    { id: 't5', title: 'Deploy Project' }
];


export const products: Iproduct[] = [
    {
        id: 'p1',
        name: 'iPhone 15 Pro',
        price: 129999,
        description: 'Apple flagship smartphone with A17 Pro chip and titanium body.',
        imgUrl: 'https://picsum.photos/seed/iphone/500/500'
    },
    {
        id: 'p2',
        name: 'Samsung Galaxy S24',
        price: 79999,
        description: 'Powerful Android phone with AI features and stunning display.',
        imgUrl: 'https://picsum.photos/seed/samsung/500/500'
    },
    {
        id: 'p3',
        name: 'Nike Running Shoes',
        price: 5999,
        description: 'Lightweight running shoes for daily training and comfort.',
        imgUrl: 'https://picsum.photos/seed/shoes/500/500'
    },
    {
        id: 'p4',
        name: 'Sony Headphones',
        price: 19999,
        description: 'Noise-cancelling wireless headphones with premium sound.',
        imgUrl: 'https://picsum.photos/seed/headphone/500/500'
    }
];
