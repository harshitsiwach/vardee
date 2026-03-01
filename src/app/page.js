import styles from './page.module.css';
import Link from 'next/link';

const categories = [
  {
    title: 'School Uniforms',
    desc: 'Crisp, durable uniforms that make every student proud',
    icon: '🎒',
    color: '#1a3c2a',
  },
  {
    title: 'Winter Jackets',
    desc: 'Stay warm through Himachal\'s coldest months',
    icon: '🧥',
    color: '#7a2332',
  },
  {
    title: 'Sweaters & Cardigans',
    desc: 'Soft knits for everyday comfort in the hills',
    icon: '🧶',
    color: '#d4963a',
  },
  {
    title: 'Accessories',
    desc: 'Caps, mufflers, gloves & more for the perfect finish',
    icon: '🧣',
    color: '#2d5a3f',
  },
];

const products = [
  { name: 'Classic White Shirt', price: '₹450', category: 'School Uniform', badge: 'Bestseller' },
  { name: 'Navy Blue Blazer', price: '₹1,200', category: 'School Uniform', badge: null },
  { name: 'Wool Pullover', price: '₹899', category: 'Winter Wear', badge: 'New' },
  { name: 'Quilted Jacket', price: '₹1,599', category: 'Winter Wear', badge: 'Popular' },
  { name: 'Grey Trousers', price: '₹550', category: 'School Uniform', badge: null },
  { name: 'Knit Cardigan', price: '₹749', category: 'Winter Wear', badge: null },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    text: 'Vardee uniforms last the entire school year. My kids love wearing them!',
    role: 'Parent, DAV School Solan',
  },
  {
    name: 'Rajesh Thakur',
    text: 'Best winter jackets in Solan. Great quality at affordable prices.',
    role: 'Customer since 2019',
  },
  {
    name: 'Anita Verma',
    text: 'The sweaters are so warm and comfortable. Perfect for our Himachali winters.',
    role: 'Regular Customer',
  },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGradient}></div>
          <div className={styles.heroPattern}></div>
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={`label ${styles.heroLabel} animate-fade-in-up`}>
              🌲 Crafted in the Hills of Himachal
            </span>
            <h1 className={`heading-xl ${styles.heroTitle} animate-fade-in-up delay-1`}>
              Dress with <em>Pride</em>,<br />
              Stay <em>Warm</em> in Style
            </h1>
            <p className={`body-lg ${styles.heroDesc} animate-fade-in-up delay-2`}>
              Premium school uniforms and winter clothing for students and families in Solan, Himachal Pradesh. Quality you can trust, warmth you can feel.
            </p>
            <div className={`${styles.heroActions} animate-fade-in-up delay-3`}>
              <Link href="/collections" className="btn btn-primary">
                Shop Collections
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
              <Link href="/about" className="btn btn-secondary">
                Our Story
              </Link>
            </div>
          </div>
          <div className={`${styles.heroVisual} animate-fade-in delay-2`}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardInner}>
                <span className={styles.heroCardIcon}>🏔️</span>
                <h3>Solan, HP</h3>
                <p>Mushroom City of India</p>
              </div>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>1000+</span>
                <span className={styles.statLabel}>Happy Students</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>50+</span>
                <span className={styles.statLabel}>Schools Served</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span>Scroll to explore</span>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* ===== CATEGORIES SECTION ===== */}
      <section className={`section ${styles.categoriesSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="label">What We Offer</span>
            <h2 className="heading-lg">Our Collections</h2>
            <p className="body-md" style={{ color: 'var(--color-gray)', maxWidth: '500px' }}>
              From crisp school uniforms to cozy winter wear — we&apos;ve got you covered for every season in the hills.
            </p>
          </div>
          <div className={styles.categoriesGrid}>
            {categories.map((cat, i) => (
              <Link href="/collections" key={cat.title} className={styles.categoryCard} style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                <div className={styles.categoryIcon} style={{ background: cat.color }}>
                  <span>{cat.icon}</span>
                </div>
                <h3 className="heading-sm">{cat.title}</h3>
                <p className="body-sm" style={{ color: 'var(--color-gray)' }}>{cat.desc}</p>
                <span className={styles.categoryArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className={`section ${styles.productsSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="label">Handpicked for You</span>
            <h2 className="heading-lg">Featured Products</h2>
          </div>
          <div className={styles.productsGrid}>
            {products.map((product, i) => (
              <div key={i} className={styles.productCard} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                <div className={styles.productImage}>
                  <div className={styles.productPlaceholder}>
                    <span>{product.category === 'School Uniform' ? '👔' : '🧥'}</span>
                  </div>
                  {product.badge && (
                    <span className={styles.productBadge}>{product.badge}</span>
                  )}
                </div>
                <div className={styles.productInfo}>
                  <span className={styles.productCategory}>{product.category}</span>
                  <h4 className={styles.productName}>{product.name}</h4>
                  <span className={styles.productPrice}>{product.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.productsAction}>
            <Link href="/collections" className="btn btn-secondary">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TRUST SECTION ===== */}
      <section className={`section ${styles.trustSection}`}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>✅</span>
              <h4>Premium Quality</h4>
              <p>Durable fabrics that withstand daily wear, washes, and Himachali weather.</p>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🏔️</span>
              <h4>Made for the Hills</h4>
              <p>Designed for Himachal&apos;s climate — warm enough for cold winters, comfortable year-round.</p>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>💰</span>
              <h4>Fair Prices</h4>
              <p>Quality clothing shouldn&apos;t break the bank. Affordable prices for every family.</p>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>🤝</span>
              <h4>Local Business</h4>
              <p>Proudly serving Solan and nearby communities. Your trusted neighborhood store.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className={`section ${styles.testimonialsSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="label">What People Say</span>
            <h2 className="heading-lg">Loved by Families</h2>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.map((t, i) => (
              <div key={i} className={styles.testimonialCard} style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                <div className={styles.testimonialStars}>★★★★★</div>
                <p className={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaContent}>
            <span className="label" style={{ color: 'var(--color-amber-glow)' }}>Visit Us Today</span>
            <h2 className="heading-lg" style={{ color: 'var(--color-white)' }}>
              Come Visit Our Store in Solan
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '500px', margin: '0 auto' }}>
              Main Market, Solan, Himachal Pradesh 173211. Open Monday to Saturday, 10 AM – 7 PM.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/contact" className="btn btn-amber">
                Get Directions
              </Link>
              <a href="https://wa.me/91XXXXXXXXXX" className="btn btn-secondary" style={{ borderColor: 'white', color: 'white' }}>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
