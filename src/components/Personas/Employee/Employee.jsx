import React from 'react';
import styles from './Employee.module.css';

export default function Employee() {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.profilePic}>[Photo]</div>
                <h1 className={styles.name}>John Doe</h1>
                <p className={styles.role}>Senior Software Engineer</p>

                <div className={styles.contactInfo}>
                    <h3>Contact</h3>
                    <div className={styles.contactItem}>john.doe@example.com</div>
                    <div className={styles.contactItem}>linkedin.com/in/johndoe</div>
                    <div className={styles.contactItem}>+1 234 567 890</div>
                </div>
            </aside>

            <main className={styles.mainContent}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Experience</h2>

                    <div className={styles.job}>
                        <div className={styles.jobHeader}>
                            <div>
                                <span className={styles.jobTitle}>Senior Full Stack Developer</span> @ <span className={styles.jobCompany}>Tech Corp</span>
                            </div>
                            <span className={styles.jobDate}>2022 - Present</span>
                        </div>
                        <p className={styles.jobDesc}>
                            Leading a team of 5 developers in building scalable microservices.
                            Optimized database queries reducing load times by 40%.
                        </p>
                    </div>

                    <div className={styles.job}>
                        <div className={styles.jobHeader}>
                            <div>
                                <span className={styles.jobTitle}>Software Engineer</span> @ <span className={styles.jobCompany}>StartUp Inc</span>
                            </div>
                            <span className={styles.jobDate}>2020 - 2022</span>
                        </div>
                        <p className={styles.jobDesc}>
                            Developed key features for the flagship product using React and Node.js.
                            Collaborated with product managers to define requirements.
                        </p>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Key Projects</h2>
                    <div className={styles.projectGrid}>
                        <div className={styles.projectCard}>
                            <h3>Enterprise Dashboard</h3>
                            <p>A comprehensive analytics dashboard for enterprise clients.</p>
                        </div>
                        <div className={styles.projectCard}>
                            <h3>Payment Gateway Integration</h3>
                            <p>Secure integration with multiple payment providers.</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
