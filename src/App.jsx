import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Work from './components/Work/Work.jsx';
import Experience from './components/Experience/Experience.jsx';
import Skills from './components/Skills/Skills.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import NotFound from './components/NotFound/NotFound.jsx';

import styles from './App.module.css';

// Unlinked pages. Loaded on demand so visitors to the main page don't download Firebase.
const AdventCalendar = lazy(() => import('./components/AdventCalendar/AdventCalendar.jsx'));
const BirthMonth = lazy(() => import('./components/BirthMonth/BirthMonth.jsx'));

function Home() {
    // Coming from another page to /#work, the section doesn't exist until React renders it.
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) document.getElementById(id)?.scrollIntoView();
    }, []);

    return (
        <div className={styles.app}>
            <Header />
            <main>
                <Hero />
                <Work />
                <Experience />
                <Skills />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/advent" element={
                        <div style={{ margin: 0, padding: 0, overflow: 'hidden', height: '100vh', background: '#1a1a1a', textAlign: 'center' }}>
                            <AdventCalendar />
                        </div>
                    } />
                    <Route path="/birth-month" element={
                        <div className={styles.app} style={{ textAlign: 'center' }}>
                            <Header />
                            <BirthMonth />
                            <Footer />
                        </div>
                    } />
                    <Route path="/" element={<Home />} />
                    <Route path="*" element={
                        <div className={styles.app}>
                            <Header />
                            <NotFound />
                            <Footer />
                        </div>
                    } />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;
