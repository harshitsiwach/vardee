'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/collections', label: 'Collections' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <nav className={styles.nav}>
                <Link href="/" className={styles.logo} onClick={() => setIsOpen(false)}>
                    <span className={styles.logoIcon}>🌲</span>
                    <div className={styles.logoText}>
                        <span className={styles.logoName}>Vardee</span>
                        <span className={styles.logoTagline}>Since Solan, HP</span>
                    </div>
                </Link>

                <ul className={styles.desktopLinks}>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link href={link.href} className={styles.navLink}>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <Link href="/contact" className={`btn btn-primary ${styles.ctaBtn}`}>
                    Visit Store
                </Link>

                <button
                    className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </nav>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
                <div className={styles.mobileMenuInner}>
                    <ul className={styles.mobileLinks}>
                        {navLinks.map((link, i) => (
                            <li key={link.href} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                                <Link
                                    href={link.href}
                                    className={styles.mobileLink}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className={styles.mobileContact}>
                        <p>📍 Main Market, Solan, HP 173211</p>
                        <p>📞 +91-XXXXX-XXXXX</p>
                        <Link
                            href="/contact"
                            className="btn btn-amber"
                            onClick={() => setIsOpen(false)}
                        >
                            Visit Store
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
