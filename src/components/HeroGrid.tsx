import Image from 'next/image';
import styles from './HeroGrid.module.css';

export default function HeroGrid() {
  return (
    <section className={`${styles.heroGrid} fade-in`}>
      {/* Left panel */}
      <div className={styles.panel}>
        <div className={styles.imageContainer}>
          <Image
            src="/hero/hero-left.png"
            alt="Organic Forms Fragrance"
            fill
            className={styles.heroImage}
            style={{ objectPosition: 'center center' }}
            priority
            unoptimized
          />
        </div>
        <div className={styles.caption}>
          <h2 className={styles.category}>Organic Forms</h2>
          <p className={styles.description}>
            Botanical extraits poured into heavy hand-ground crystal. Delicate, nature-inspired luxury fragrances.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className={styles.panel}>
        <div className={styles.imageContainer}>
          <Image
            src="/hero/hero-right.png"
            alt="Modern Essence Fragrance Collection"
            fill
            className={styles.heroImage}
            style={{ objectPosition: 'center 42%' }}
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
      </div>
    </section>
  );
}
