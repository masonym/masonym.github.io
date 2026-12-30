import { links } from '../../content.js';
import styles from './Contact.module.css';

function Contact() {
    return (
        <section id="contact" className={styles.section}>
            <div className={styles.inner}>
                <h2>Let&apos;s talk</h2>
                <p className={styles.text}>
                    I&apos;m open to new opportunities, in Vancouver or remote. Email is the fastest way to reach me.
                </p>
                <a href={`mailto:${links.email}`} className={styles.email}>{links.email}</a>
                <p className={styles.links}>
                    <a href={links.resume} target="_blank" rel="noopener">Résumé</a>
                    <a href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                    <a href={links.github} target="_blank" rel="noopener">GitHub</a>
                </p>
            </div>
        </section>
    );
}

export default Contact;
