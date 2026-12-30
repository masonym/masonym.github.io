import { education, experience } from '../../content.js';
import styles from './Experience.module.css';

function Experience() {
    return (
        <section id="experience" className={styles.section}>
            <h2>Experience</h2>
            {experience.map((job) => (
                <article key={job.org} className={styles.row}>
                    <p className={styles.dates}>{job.dates}</p>
                    <div>
                        <h3 className={styles.role}>{job.role}</h3>
                        <p className={styles.org}>{job.org}</p>
                        {job.note && <p className={styles.note}>{job.note}</p>}
                        <ul className={styles.points}>
                            {job.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                    </div>
                </article>
            ))}
            <article className={styles.row}>
                <p className={styles.dates}>{education.dates}</p>
                <div>
                    <h3 className={styles.role}>{education.role}</h3>
                    <p className={styles.org}>{education.org}</p>
                </div>
            </article>
        </section>
    );
}

export default Experience;
