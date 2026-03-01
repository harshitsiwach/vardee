import styles from './page.module.css';

const values = [
    {
        icon: '🧵',
        title: 'Quality Craftsmanship',
        desc: 'Every stitch matters. We source premium fabrics and ensure meticulous craftsmanship in every garment we produce.',
    },
    {
        icon: '🌿',
        title: 'Sustainable Choices',
        desc: 'We believe in responsible fashion. Our materials are ethically sourced and our processes minimize waste.',
    },
    {
        icon: '❤️',
        title: 'Community First',
        desc: 'We\'re not just a store — we\'re part of the Solan community. Supporting local families is at the heart of what we do.',
    },
    {
        icon: '🏔️',
        title: 'Made for the Mountains',
        desc: 'Living in Himachal, we understand what your wardrobe needs. Our clothes are designed for this climate and lifestyle.',
    },
];

const milestones = [
    { year: 'Founded', text: 'Vardee started as a small tailoring shop in Solan\'s Main Market.' },
    { year: 'Growth', text: 'Expanded to serve 50+ schools across Solan and neighboring towns.' },
    { year: 'Winter Line', text: 'Launched our dedicated winter wear collection for Himachali families.' },
    { year: 'Today', text: '1000+ happy students and families trust Vardee for quality clothing.' },
];

export default function About() {
    return (
        <>
            {/* Page Header */}
            <section className={styles.pageHeader}>
                <div className="container">
                    <span className="label animate-fade-in-up">Our Story</span>
                    <h1 className="heading-xl animate-fade-in-up delay-1">About Vardee</h1>
                    <p className="body-lg animate-fade-in-up delay-2" style={{ color: 'var(--color-gray)', maxWidth: '600px', margin: '0 auto' }}>
                        Born in the hills of Solan, Himachal Pradesh — Vardee is more than a clothing brand.
                        We&apos;re a family that dresses families.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className={`section ${styles.storySection}`}>
                <div className={`container ${styles.storyGrid}`}>
                    <div className={styles.storyImage}>
                        <div className={styles.storyImagePlaceholder}>
                            <span>🏔️</span>
                            <p>Solan, Himachal Pradesh</p>
                        </div>
                    </div>
                    <div className={styles.storyText}>
                        <span className="label">How It Started</span>
                        <h2 className="heading-lg" style={{ color: 'var(--color-forest-dark)', marginTop: 'var(--space-sm)' }}>
                            From a Small Shop to a Trusted Brand
                        </h2>
                        <p>
                            Vardee was born out of a simple belief — every student deserves to wear a uniform that makes them feel proud,
                            and every family deserves winter clothing that truly keeps them warm.
                        </p>
                        <p>
                            Starting from a humble tailoring shop in Solan&apos;s Main Market, we&apos;ve grown into a brand that serves
                            schools and families across the region. Our journey has been guided by our commitment to quality,
                            affordability, and the unique needs of life in the hills.
                        </p>
                        <p>
                            Located in the heart of Solan — the Mushroom City of India — we draw inspiration from our
                            beautiful Himachali surroundings. The warmth of our community, the resilience of our mountains,
                            and the pride of our students fuel everything we do.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={`section ${styles.valuesSection}`}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className="label">What Drives Us</span>
                        <h2 className="heading-lg">Our Values</h2>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map((v, i) => (
                            <div key={i} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h3 className="heading-sm">{v.title}</h3>
                                <p>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className={`section ${styles.timelineSection}`}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <span className="label">Our Journey</span>
                        <h2 className="heading-lg">Milestones</h2>
                    </div>
                    <div className={styles.timeline}>
                        {milestones.map((m, i) => (
                            <div key={i} className={styles.timelineItem}>
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineContent}>
                                    <span className={styles.timelineYear}>{m.year}</span>
                                    <p>{m.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Quote */}
            <section className={`section ${styles.quoteSection}`}>
                <div className="container">
                    <blockquote className={styles.quote}>
                        <p>&ldquo;We don&apos;t just sell clothes — we dress the future of our community with pride and warmth.&rdquo;</p>
                        <cite>— The Vardee Family, Solan</cite>
                    </blockquote>
                </div>
            </section>
        </>
    );
}
