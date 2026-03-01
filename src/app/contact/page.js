'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Enquiry',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In production, this would send to an API
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setFormData({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
    };

    return (
        <>
            {/* Page Header */}
            <section className={styles.pageHeader}>
                <div className="container">
                    <span className="label animate-fade-in-up">Get In Touch</span>
                    <h1 className="heading-xl animate-fade-in-up delay-1">Contact Us</h1>
                    <p className="body-lg animate-fade-in-up delay-2" style={{ color: 'var(--color-gray)', maxWidth: '500px', margin: '0 auto' }}>
                        We&apos;d love to hear from you. Visit our store, call us, or send us a message.
                    </p>
                </div>
            </section>

            <section className={`section ${styles.contactSection}`}>
                <div className={`container ${styles.contactGrid}`}>
                    {/* Contact Form */}
                    <div className={styles.formWrapper}>
                        <h2 className="heading-md" style={{ color: 'var(--color-forest-dark)', marginBottom: 'var(--space-lg)' }}>
                            Send Us a Message
                        </h2>

                        {submitted && (
                            <div className={styles.successMsg}>
                                ✅ Thank you! We&apos;ll get back to you soon.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your name"
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX"
                                        required
                                    />
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="subject">Subject</label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                >
                                    <option>General Enquiry</option>
                                    <option>School Uniform Order</option>
                                    <option>Winter Wear Enquiry</option>
                                    <option>Bulk Order</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="message">Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us what you need..."
                                    rows={5}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.infoWrapper}>
                        <div className={styles.infoCard}>
                            <h3 className="heading-sm" style={{ color: 'var(--color-white)', marginBottom: 'var(--space-xl)' }}>
                                Store Information
                            </h3>

                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>📍</span>
                                <div>
                                    <strong>Address</strong>
                                    <p>Main Market, Solan<br />Himachal Pradesh 173211<br />India</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>📞</span>
                                <div>
                                    <strong>Phone</strong>
                                    <p>+91-XXXXX-XXXXX</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>✉️</span>
                                <div>
                                    <strong>Email</strong>
                                    <p>hello@vardee.in</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <span className={styles.infoIcon}>🕐</span>
                                <div>
                                    <strong>Store Hours</strong>
                                    <p>Monday – Saturday<br />10:00 AM – 7:00 PM<br />Sunday: Closed</p>
                                </div>
                            </div>

                            <div className={styles.infoDivider}></div>

                            <a
                                href="https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20have%20a%20question%20about%20Vardee%20products."
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.whatsappLink}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Chat on WhatsApp
                            </a>
                        </div>

                        {/* Map Embed */}
                        <div className={styles.mapWrapper}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27262.42476417!2d77.08591!3d30.9045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f842e5b495dcb%3A0xd2f8e584512c2089!2sSolan%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1709000000000!5m2!1sen!2sin"
                                width="100%"
                                height="250"
                                style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Vardee Store Location - Solan, Himachal Pradesh"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
