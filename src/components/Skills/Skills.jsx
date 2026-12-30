import { homelab, skills } from '../../content.js';
import styles from './Skills.module.css';

function Skills() {
    return (
        <section id="skills" className={styles.section}>
            <h2>Skills</h2>
            <dl className={styles.list}>
                {skills.map(({ area, items }) => (
                    <div key={area} className={styles.row}>
                        <dt>{area}</dt>
                        <dd>{items}</dd>
                    </div>
                ))}
                <div className={styles.row}>
                    <dt>Off the clock</dt>
                    <dd>{homelab}</dd>
                </div>
            </dl>
        </section>
    );
}

export default Skills;
