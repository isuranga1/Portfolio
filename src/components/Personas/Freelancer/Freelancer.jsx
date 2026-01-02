import React from 'react';
import styles from './Freelancer.module.css';

export default function Freelancer() {
    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <div className={styles.availability}>• Available for hire</div>
                <h1 className={styles.heroLargeText}>
                    CREATIVE<br />
                    DEVELOPER<br />
                    & DESIGNER
                </h1>
                <p style={{ fontSize: '1.5rem', maxWidth: '600px' }}>
                    Helping brands stand out in the digital noise through bold interactions and clean code.
                </p>
            </div>

            <div className={styles.projects}>
                <ul className={styles.projectList}>
                    <li className={styles.projectItem}>
                        <span className={styles.projectName}>Neon Bank</span>
                        <span className={styles.projectType}>Fintech App</span>
                    </li>
                    <li className={styles.projectItem}>
                        <span className={styles.projectName}>Studio Flow</span>
                        <span className={styles.projectType}>Portfolio Site</span>
                    </li>
                    <li className={styles.projectItem}>
                        <span className={styles.projectName}>EcoTrack</span>
                        <span className={styles.projectType}>Mobile App</span>
                    </li>
                </ul>
            </div>

            <div className={styles.videoReel}>
                <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Showreel 2024</h2>
                <div style={{
                    width: '100%',
                    maxWidth: '800px',
                    height: '450px',
                    margin: '0 auto',
                    background: '#333',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white'
                }}>
                    [VIDEO: Motion Graphics Reel]
                </div>
            </div>
        </div>
    );
}
