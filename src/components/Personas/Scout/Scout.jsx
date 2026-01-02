import React from 'react';
import styles from './Scout.module.css';

export default function Scout() {
    return (
        <div className={styles.container}>
            <header className={styles.banner}>
                <h1 className={styles.title}>Scout Life</h1>
            </header>

            <div className={styles.content}>
                <section>
                    <h2 className={styles.sectionTitle}>Badges & Achievements</h2>
                    <div className={styles.badgeGrid}>
                        <div className={styles.badge}>
                            <span>First Aid</span>
                            <small>Master</small>
                        </div>
                        <div className={styles.badge}>
                            <span>Navigation</span>
                            <small>Expert</small>
                        </div>
                        <div className={styles.badge}>
                            <span>Survival</span>
                            <small>Elite</small>
                        </div>
                        <div className={styles.badge}>
                            <span>Leadership</span>
                            <small>Gold</small>
                        </div>
                    </div>
                </section>

                <section style={{ marginTop: '4rem' }}>
                    <h2 className={styles.sectionTitle}>Expedition Log</h2>
                    <div className={styles.gallery}>
                        <div className={styles.photoFrame}>
                            <div className={styles.photoPlaceholder}>[IMG: Mountain Peak]</div>
                            <p>Summit 2024</p>
                        </div>
                        <div className={styles.photoFrame}>
                            <div className={styles.photoPlaceholder}>[IMG: Campfire]</div>
                            <p>Night Watch</p>
                        </div>
                        <div className={styles.photoFrame}>
                            <div className={styles.photoPlaceholder}>[IMG: River Crossing]</div>
                            <p>The Great Trek</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
