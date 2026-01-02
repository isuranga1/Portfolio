import React from 'react';
import styles from './Musician.module.css';

export default function Musician() {
    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <div className={styles.equalizer}>
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className={styles.bar}></div>
                    ))}
                </div>
                <h1 className={styles.artistName}>The Sound</h1>
                <p className={styles.subText}>Composer • Producer • Performer</p>
            </div>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Latest Tracks</h2>
                <ul className={styles.trackList}>
                    <li className={styles.track}>
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                            <span className={styles.trackNumber}>01</span>
                            <button className={styles.playButton}>▶</button>
                            <span className={styles.trackTitle}>Midnight Synth</span>
                        </div>
                        <span className={styles.trackDuration}>3:45</span>
                    </li>
                    <li className={styles.track}>
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                            <span className={styles.trackNumber}>02</span>
                            <button className={styles.playButton}>▶</button>
                            <span className={styles.trackTitle}>Neon Highway</span>
                        </div>
                        <span className={styles.trackDuration}>4:12</span>
                    </li>
                    <li className={styles.track}>
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                            <span className={styles.trackNumber}>03</span>
                            <button className={styles.playButton}>▶</button>
                            <span className={styles.trackTitle}>Digital Rain</span>
                        </div>
                        <span className={styles.trackDuration}>2:58</span>
                    </li>
                </ul>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Live Moments</h2>
                <div className={styles.galleryGrid}>
                    <div className={styles.photo}>[IMG: Concert Crowd]</div>
                    <div className={styles.photo}>[IMG: Guitar Solo]</div>
                    <div className={styles.photo}>[IMG: Studio Gear]</div>
                    <div className={styles.photo}>[IMG: Backstage]</div>
                </div>
            </section>
        </div>
    );
}
