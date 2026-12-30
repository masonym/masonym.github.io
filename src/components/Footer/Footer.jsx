import styles from './Footer.module.css';

function Footer() {
    return (
        <footer className={styles.footer}>
            <p>© {new Date().getFullYear()} Mason Leitch</p>
        </footer>
    );
}

export default Footer;
