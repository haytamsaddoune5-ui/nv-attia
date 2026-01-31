import styles from './page.module.css';
import Link from 'next/link';
import { Hammer, Layers, Award, Instagram, ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Mastery in Every Tile
            <span className={styles.arabic}>إتقان في كل بلاطة</span>
          </h1>
          <p className={styles.subtitle}>
            Transforming spaces with precision, elegance, and durable ceramic solutions.
            <span className={styles.arabic}>تحويل المساحات بدقة وأناقة وحلول سيراميك متينة.</span>
          </p>
          <Link href="/contact" className={styles.ctaButton}>
            Get a Quote
            <span className={styles.arabicBtn}>احصل على عرض سعر</span>
          </Link>
        </div>
      </section>

      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>
          Why Choose Us
          <span className={styles.arabic}>لماذا تختارنا</span>
        </h2>
        <div className={styles.grid}>
          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <Hammer size={32} />
            </div>
            <h3>
              Expert Installation
              <span className={styles.arabic}>تركيب احترافي</span>
            </h3>
            <p>
              Over 10 years of experience ensuring every tile is placed with absolute precision.
              <span className={styles.arabic}>أكثر من 10 سنوات من الخبرة لضمان وضع كل بلاطة بدقة متناهية.</span>
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <Layers size={32} />
            </div>
            <h3>
              Premium Materials
              <span className={styles.arabic}>مواد فاخرة</span>
            </h3>
            <p>
              We work with the finest ceramics, porcelain, and stone to guarantee lasting beauty.
              <span className={styles.arabic}>نعمل مع أجود أنواع السيراميك والبورسلين والحجر لضمان جمال دائم.</span>
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconWrapper}>
              <Award size={32} />
            </div>
            <h3>
              Guaranteed Satisfaction
              <span className={styles.arabic}>رضا مضمون</span>
            </h3>
            <p>
              Your satisfaction is our priority. We don't leave until the job is perfect.
              <span className={styles.arabic}>رضاكم هو أولويتنا. لا نغادر حتى يكون العمل مثالياً.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className={styles.instagramSection}>
        <div className={styles.instagramInner}>
          <div className={styles.instagramIconBig}>
            <Instagram size={48} />
          </div>
          <div className={styles.instagramText}>
            <h2 className={styles.instagramTitle}>
              Follow Our Journey
              <span className={styles.arabicHeading}>تابع رحلتنا</span>
            </h2>
            <p className={styles.instagramDescription}>
              Get inspired by our latest projects and behind-the-scenes content.
              <span className={styles.arabic}>استلهم من أحدث مشاريعنا ومحتوى الكواليس.</span>
            </p>
          </div>
          <a
            href="https://www.instagram.com/7amza_atia?igsh=YzVwbGluaXpjaDZm&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instagramBtn}
          >
            <Instagram size={20} />
            <span>@7amza_atia</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
