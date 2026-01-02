import React from 'react';
import styles from './Traveller.module.css';

export default function Traveller() {
    return (
        <div className={styles.container}>
            <header className={styles.hero}>
                <h1 className={styles.heroTitle}>Wanderlust</h1>
                <p className={styles.heroSubtitle}>Capture the World</p>
            </header>

            <div className={styles.content}>
                <div className={styles.grid}>
                    <div className={`${styles.card} ${styles.gridItemLarge}`}>
                        {/* Placeholder color instead of real image if not available */}
                        <div className={styles.cardImage} style={{ background: '#34495e' }}></div>
                        <div className={styles.cardOverlay}>
                            <h3 className={styles.cardTitle}>Kyoto Nights</h3>
                            <div className={styles.cardLocation}>Japan</div>
                        </div>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardImage} style={{ background: '#e67e22' }}></div>
                        <div className={styles.cardOverlay}>
                            <h3 className={styles.cardTitle}>Sahara Trek</h3>
                            <div className={styles.cardLocation}>Morocco</div>
                        </div>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.cardImage} style={{ background: '#16a085' }}></div>
                        <div className={styles.cardOverlay}>
                            <h3 className={styles.cardTitle}>Northern Lights</h3>
                            <div className={styles.cardLocation}>Iceland</div>
                        </div>
                    </div>

                    <div className={`${styles.card} ${styles.gridItemLarge}`}>
                        <div className={styles.cardImage} style={{ background: '#2980b9' }}></div>
                        <div className={styles.cardOverlay}>
                            <h3 className={styles.cardTitle}>Great Barrier Reef</h3>
                            <div className={styles.cardLocation}>Australia</div>
                        </div>
                    </div>
                </div>

                <section className={styles.videoSection}>
                    <h2 className={styles.sectionHeader}>Travel Vlogs</h2>
                    <div style={{
                        width: '100%',
                        height: '400px',
                        background: '#222',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid #444',
                        borderRadius: '8px'
                    }}>
                        [Featured Video Placeholder]
                    </div>
                </section>
            </div>
        </div>
    );
}
