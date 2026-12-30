import styles from './NotFound.module.css';

function NotFound() {
    return (
        <main className={styles.main}>
            <h1>This page doesn&apos;t exist</h1>
            <p>The link may be old. <a href="/">Go to the home page</a></p>
        </main>
    );
}

export default NotFound;
