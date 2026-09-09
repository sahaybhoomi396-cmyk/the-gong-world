import Image from 'next/image';
import styles from './HeroGrid.module.css';

export default function HeroGrid() {
  return (
    <section className={`${styles.heroGrid} fade-in`}>
      {/* Left panel */}
      <div className={styles.panel}>
        <div className={styles.imageContainer}>
          <Image
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop"
            alt="Organic Forms Fragrance"
            fill
            className={styles.heroImage}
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
            src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop"
            alt="Modern Essence Fragrance Collection"
            fill
            className={styles.heroImage}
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
