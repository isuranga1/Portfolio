import React from 'react';
import styles from './NavBar.module.css';

const personas = [
    'Academic',
    'Tech Contestant',
    'Volunteer',
    'Scout',
    'Employee',
    'Traveller',
    'Free Lancer',
    'Entrepreneur',
    'Musician'
];

export default function NavBar({ currentPersona, setPersona }) {
    return (
        <nav className={styles.navContainer}>
            {personas.map((persona) => (
                <button
                    key={persona}
                    className={`${styles.navButton} ${currentPersona === persona ? styles.active : ''}`}
                    onClick={() => setPersona(persona)}
                >
                    {persona}
                </button>
            ))}
        </nav>
    );
}
