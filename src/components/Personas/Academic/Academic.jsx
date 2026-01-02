import React from 'react';
import styles from './Academic.module.css';

export default function Academic() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Curriculum Vitae</h1>
                <p className={styles.subtitle}>Research • Publications • Education</p>
            </header>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Research Interests</h2>
                <p>
                    specializing in Artificial Intelligence, Human-Computer Interaction, and
                    Computational Linguistics. Focused on developing agents that can
                    seamlessly collaborate with humans in complex creative tasks.
                </p>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Selected Publications</h2>

                <div className={styles.paper}>
                    <div className={styles.paperTitle}>Modular Architectures for Multi-Persona Interfaces</div>
                    <div className={styles.meta}>J. Doe, et al. | Journal of Interface Design, 2025</div>
                    <p className={styles.abstract}>
                        An exploration of component-based styling isolation in modern web applications,
                        demonstrating how distinct visual identities can coexist within a single SPA.
                    </p>
                </div>

                <div className={styles.paper}>
                    <div className={styles.paperTitle}>Agentic Coding: A New Paradigm</div>
                    <div className={styles.meta}>J. Doe | International Conference on AI Agents, 2024</div>
                    <p className={styles.abstract}>
                        Discussing the implications of LLM-driven development cycles and the
                        future of pair programming.
                    </p>
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Education</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <strong>PhD in Computer Science</strong>
                    <span>University of Technology</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>BSc in Software Engineering</strong>
                    <span>Institute of Science</span>
                </div>
            </section>
        </div>
    );
}
