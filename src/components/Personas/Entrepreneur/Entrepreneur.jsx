import React from 'react';
import styles from './Entrepreneur.module.css';

export default function Entrepreneur() {
    return (
        <div className={styles.container}>
            <section className={styles.slide}>
                <h1 className={styles.slideTitle}>Visionary. Builder. Founder.</h1>
                <p className={styles.slideContent}>
                    Identifying market gaps and building scalable solutions for tomorrow's problems.
                    Transforming ideas into sustainable business models.
                </p>
            </section>

            <section className={styles.slide}>
                <h1 className={styles.slideTitle}>Track Record</h1>
                <div className={styles.statsGrid}>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>3</span>
                        <span className={styles.statLabel}>Startups Founded</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>$2M+</span>
                        <span className={styles.statLabel}>Revenue Generated</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>15k+</span>
                        <span className={styles.statLabel}>Active Users</span>
                    </div>
                </div>
            </section>

            <section className={styles.slide}>
                <h1 className={styles.slideTitle}>Current Venture</h1>
                <p className={styles.slideContent}>
                    <strong style={{ color: 'white' }}>NextGen AI Solutions</strong><br />
                    Leveraging generative agents to automate complex cognitive workflows in the enterprise space.
                </p>
                <button className={styles.ctaButton}>View Pitch Deck</button>
            </section>
        </div>
    );
}
