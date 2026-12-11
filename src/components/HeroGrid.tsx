import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroGrid.module.css';

export default function HeroGrid() {
  return (
    <section className={`${styles.heroGrid} fade-in`}>
      {/* Left panel — Swarovski Jewellery */}
      <Link href="/collections/swarovski-jewellery" className={styles.panel}>
        <div className={styles.imageContainer}>
          <Image
            src="/hero/hero-swarovski.jpg"
            alt="Swarovski Open The Wonder — Crystal Jewellery Collection"
            fill
            className={styles.heroImage}
            style={{ objectPosition: 'center top' }}
            priority
            unoptimized
          />
        </div>
        <div className={styles.caption}>
          <h2 className={styles.category}>Swarovski Crystal</h2>
          <p className={styles.description}>
            Precision-faceted Swarovski necklaces, Millenia bracelets &amp; drop earrings crafted to illuminate fine scents.
          </p>
        </div>
      </Link>

      {/* Right panel — Fragrances */}
      <Link href="/collections/fragrances" className={styles.panel}>
        <div className={styles.imageContainer}>
          <Image
            src="/hero/hero-right.png"
            alt="Chanel Chance Eau Splendide — Modern Essence"
            fill
            className={styles.heroImage}
            style={{ objectPosition: 'center 28%' }}
            priority
            unoptimized
          />
        </div>
        <div className={styles.caption}>
          <h2 className={styles.category}>Modern Essence</h2>
          <p className={styles.description}>
            Sculptural perfume bottles &amp; couture silhouettes. Avant-garde artisan scents engineered to endure.
          </p>
        </div>
      </Link>
    </section>
  );
}
