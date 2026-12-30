import { links } from '../../content.js';
import ModeToggle from '../ModeToggle/ModeToggle.jsx';
import styles from './Header.module.css';

function Header() {
    return (
        <header className={styles.header}>
            <a href="/" className={styles.name}>Mason Leitch</a>
            <nav className={styles.nav} aria-label="Main">
                <a href="/#work">Work</a>
                <a href="/#experience">Experience</a>
                <a href="/#skills">Skills</a>
                <a href="/#contact">Contact</a>
                <a href={links.resume} target="_blank" rel="noopener">Résumé</a>
            </nav>
            <ModeToggle />
        </header>
    );
}

export default Header;
