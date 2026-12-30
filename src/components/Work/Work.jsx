import { work } from '../../content.js';
import styles from './Work.module.css';

function Work() {
    return (
        <section id="work" className={styles.section}>
            <h2>Selected work</h2>
            {work.map((project) => (
                <article key={project.id} className={styles.project}>
                    <div className={styles.intro}>
                        <h3 className={styles.title}>{project.title}</h3>
                        <p className={styles.context}>{project.context}</p>
                        <p className={styles.summary}>{project.summary}</p>
                        {project.results && (
                            <ul className={styles.results}>
                                {project.results.map((result) => <li key={result}>{result}</li>)}
                            </ul>
                        )}
                    </div>
                    <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="1440"
                        height="900"
                        loading="lazy"
                        className={styles.image}
                    />
                    {project.pipeline && (
                        <ol className={styles.pipeline} aria-label="How the data gets to the site">
                            {project.pipeline.map((step) => (
                                <li key={step.name}>
                                    <strong>{step.name}</strong> {step.does}
                                </li>
                            ))}
                        </ol>
                    )}
                    <div className={styles.detail}>
                        <h4>{project.detailTitle}</h4>
                        <p>{project.detail}</p>
                    </div>
                    <div className={styles.meta}>
                        <p>{project.stack}</p>
                        <p className={styles.links}>
                            {project.links.map((link) => (
                                <a key={link.href} href={link.href} target="_blank" rel="noopener">{link.label}</a>
                            ))}
                        </p>
                    </div>
                </article>
            ))}
        </section>
    );
}

export default Work;
