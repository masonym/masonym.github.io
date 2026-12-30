import headshot from '../../assets/headshot.webp';
import { links } from '../../content.js';
import styles from './Hero.module.css';

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.layout}>
                <div className={styles.text}>
                    <h1 className={styles.headline}>I build web apps that businesses run on, then keep them running.</h1>
                    <p className={styles.lede}>
                        I&apos;m Mason, a full-stack developer in Vancouver, BC. One of my platforms handles
                        $300K+ a year in event registrations. Another is used by about 15,000 people a month.
                    </p>
                    <div className={styles.actions}>
                        <a href={links.resume} target="_blank" rel="noopener" className={styles.primary}>View résumé</a>
                        <a href={`mailto:${links.email}`} className={styles.secondary}>Email me</a>
                    </div>
                </div>
                <img
                    src={headshot}
                    width="1100"
                    height="1100"
                    alt="Mason smiling in front of a row of orange torii gates"
                    className={styles.photo}
                />
            </div>
        </section>
    );
}

export default Hero;
