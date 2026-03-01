'use client';

import { useState } from 'react';
import styles from './page.module.css';

const allProducts = [
    { name: 'Classic White Shirt', price: '₹450', category: 'School Uniforms', badge: 'Bestseller' },
    { name: 'Navy Blue Blazer', price: '₹1,200', category: 'School Uniforms', badge: null },
    { name: 'Grey Trousers', price: '₹550', category: 'School Uniforms', badge: null },
    { name: 'School Tie (Striped)', price: '₹150', category: 'School Uniforms', badge: null },
    { name: 'Pleated Skirt', price: '₹480', category: 'School Uniforms', badge: 'Popular' },
    { name: 'House T-Shirt', price: '₹350', category: 'School Uniforms', badge: null },
    { name: 'Quilted Jacket', price: '₹1,599', category: 'Winter Wear', badge: 'New' },
    { name: 'Wool Pullover', price: '₹899', category: 'Winter Wear', badge: null },
    { name: 'Knit Cardigan', price: '₹749', category: 'Winter Wear', badge: null },
    { name: 'Puffer Vest', price: '₹999', category: 'Winter Wear', badge: 'Popular' },
    { name: 'Fleece Hoodie', price: '₹1,099', category: 'Winter Wear', badge: null },
    { name: 'Thermal Inner Wear', price: '₹399', category: 'Winter Wear', badge: 'Bestseller' },
    { name: 'Woolen Cap', price: '₹199', category: 'Accessories', badge: null },
    { name: 'Knit Muffler', price: '₹249', category: 'Accessories', badge: null },
    { name: 'Winter Gloves', price: '₹299', category: 'Accessories', badge: 'New' },
    { name: 'School Belt', price: '₹180', category: 'Accessories', badge: null },
    { name: 'School Socks (Pack of 3)', price: '₹199', category: 'Accessories', badge: null },
    { name: 'School Bag', price: '₹850', category: 'Accessories', badge: null },
];

const filters = ['All', 'School Uniforms', 'Winter Wear', 'Accessories'];

const iconMap = {
    'School Uniforms': '👔',
    'Winter Wear': '🧥',
    'Accessories': '🧣',
};

export default function Collections() {
    const [active, setActive] = useState('All');

    const filtered = active === 'All'
        ? allProducts
        : allProducts.filter(p => p.category === active);

    return (
        <>
            {/* Page Header */}
            <section className={styles.pageHeader}>
                <div className="container">
                    <span className="label animate-fade-in-up">Our Products</span>
                    <h1 className="heading-xl animate-fade-in-up delay-1">Collections</h1>
                    <p className="body-lg animate-fade-in-up delay-2" style={{ color: 'var(--color-gray)', maxWidth: '500px', margin: '0 auto' }}>
                        Explore our range of school uniforms, winter wear, and accessories — all crafted for comfort and durability.
                    </p>
                </div>
            </section>

            {/* Filter & Products */}
            <section className={`section ${styles.shopSection}`}>
                <div className="container">
                    {/* Filters */}
                    <div className={styles.filters}>
                        {filters.map((f) => (
                            <button
                                key={f}
                                className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
                                onClick={() => setActive(f)}
                            >
                                {f}
                                {active === f && (
                                    <span className={styles.filterCount}>{filtered.length}</span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Products Grid */}
                    <div className={styles.productsGrid}>
                        {filtered.map((product, i) => (
                            <div key={`${product.name}-${i}`} className={styles.productCard}>
                                <div className={styles.productImage}>
                                    <div className={styles.productPlaceholder}>
                                        <span>{iconMap[product.category] || '👕'}</span>
                                    </div>
                                    {product.badge && (
                                        <span className={styles.productBadge}>{product.badge}</span>
                                    )}
                                    <div className={styles.productOverlay}>
                                        <button className={styles.quickView}>View Details</button>
                                    </div>
                                </div>
                                <div className={styles.productInfo}>
                                    <span className={styles.productCategory}>{product.category}</span>
                                    <h4 className={styles.productName}>{product.name}</h4>
                                    <div className={styles.productBottom}>
                                        <span className={styles.productPrice}>{product.price}</span>
                                        <a
                                            href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(`Hi! I'm interested in ${product.name} (${product.price}). Is it available?`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.enquireBtn}
                                        >
                                            Enquire →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className={styles.bottomCta}>
                        <p>Can&apos;t find what you&apos;re looking for?</p>
                        <a
                            href="https://wa.me/91XXXXXXXXXX?text=Hi!%20I%20need%20help%20finding%20a%20product."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            Message Us on WhatsApp
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
