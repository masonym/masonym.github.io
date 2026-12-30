import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import styles from './ModeToggle.module.css';

function ModeToggle() {
    // index.html sets the attribute before React loads.
    const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme'));
    const next = theme === 'dark' ? 'light' : 'dark';

    const switchTheme = () => {
        document.documentElement.setAttribute('data-theme', next);
        try {
            localStorage.setItem('theme', next);
        } catch {
            // Storage blocked: the choice lasts until reload.
        }
        setTheme(next);
    };

    return (
        <button type="button" className={styles.toggle} onClick={switchTheme} aria-label={`Switch to ${next} mode`}>
            {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
    );
}

export default ModeToggle;
