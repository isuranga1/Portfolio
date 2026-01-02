import React from 'react';
import styles from './Volunteer.module.css';

export default function Volunteer() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Community Service</h1>
                <p className={styles.subtitle}>Making a difference, one hand at a time.</p>
            </header>

            <div className={styles.grid}>
                <div className={styles.card}>
                    <div className={styles.cardImagePlaceholder}>
                        [Photo: Teaching Kids]
                    </div>
                    <div className={styles.cardContent}>
                        <h3 className={styles.cardTitle}>Education for All</h3>
                        <p className={styles.cardText}>
                            Spent weekends tutoring underprivileged children in mathematics and basic coding logic.
                        </p>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardImagePlaceholder}>
                        [Photo: Beach Cleanup]
                    </div>
                    <div className={styles.cardContent}>
                        <h3 className={styles.cardTitle}>Eco Warriors</h3>
                        <p className={styles.cardText}>
                            Organized monthly beach cleanups removing over 500kg of plastic waste from local shores.
                        </p>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardImagePlaceholder}>
                        [Photo: Food Drive]
                    </div>
                    <div className={styles.cardContent}>
                        <h3 className={styles.cardTitle}>Food Bank Assistant</h3>
                        <p className={styles.cardText}>
                            Helped sort and distribute care packages to 200+ families during the holiday season.
                        </p>
                    </div>
                </div>
            </div>

            <section className={styles.gallerySection}>
                <h2 className={styles.galleryTitle}>Impact Gallery</h2>
                <div className={styles.grid}>
                    {/* Placeholder for video content */}
                    <div className={styles.card}>
                        <div className={styles.cardImagePlaceholder} style={{ background: '#cbd5e0', color: '#4a5568' }}>
                            [VIDEO: Cleanup Vlog]
                        </div>
                        <div className={styles.cardContent}>
                            <p className={styles.cardText}>A day in the life of a volunteer.</p>
                        </div>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardImagePlaceholder} style={{ background: '#cbd5e0', color: '#4a5568' }}>
                            [VIDEO: Student Feedback]
                        </div>
                        <div className={styles.cardContent}>
                            <p className={styles.cardText}>Testimonials from my students.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
