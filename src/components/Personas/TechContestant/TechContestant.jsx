import React from 'react';
import styles from './TechContestant.module.css';

export default function TechContestant() {
    return (
        <div className={styles.container}>
            <div className={styles.terminalWindow}>
                <div className={styles.commandBar}>
                    <span className={styles.user}>root@contestant:~/competitions$</span>
                    <span>100%</span>
                </div>

                <section className={styles.section}>
                    <div className={styles.sectionHeader}>./LATEST_WINS</div>
                    <div className={styles.entry}>
                        <div className={styles.entryTitle}>Global Hackathon 2025</div>
                        <div className={styles.entryMeta}>Position: 1st Place | Stack: Rust, WASM</div>
                        <p>Built a decentralized file sharing protocol in 48 hours. Optimized for low-latency networks.</p>
                        <div>
                            <span className={styles.badge}>ALGO</span>
                            <span className={styles.badge}>RUST</span>
                        </div>
                    </div>
                    <div className={styles.entry}>
                        <div className={styles.entryTitle}>CodeForces Round #998</div>
                        <div className={styles.entryMeta}>Rank: Top 0.1%</div>
                        <p>Solved all 5 problems within 2 hours. Focused on DP and Graph Theory.</p>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.sectionHeader}>./SKILLS</div>
                    <p>
                        [====================] 100% Algorithms<br />
                        [==================  ] 90% System Design<br />
                        [===============     ] 75% Cryptography
                    </p>
                </section>

                <div>
                    <span className={styles.user}>root@contestant:~/competitions$</span> <span className={styles.cursor}></span>
                </div>
            </div>
        </div>
    );
}
