import styles from './page.module.css';
import Image from 'next/image';
import { Instagram, ExternalLink } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'Modern Bathroom Renovation',
        titleAr: 'تجديد حمام عصري',
        image: '/images/modern_bathroom.png'
    },
    {
        id: 2,
        title: 'Luxury Kitchen Backsplash',
        titleAr: 'بلاط مطبخ فاخر',
        image: '/images/luxury_kitchen_backsplash.png'
    },
    {
        id: 3,
        title: 'Outdoor Patio Tiling',
        titleAr: 'تبليط الفناء الخارجي',
        image: '/images/outdoor_patio.png'
    },
    {
        id: 4,
        title: 'Commercial Lobby Flooring',
        titleAr: 'أرضيات ردهة تجارية',
        image: '/images/commercial_lobby.png'
    },
    {
        id: 5,
        title: 'Vintage Style Hallway',
        titleAr: 'ممر بطراز كلاسيكي',
        image: '/images/vintage_hallway.png'
    },
    {
        id: 6,
        title: 'Minimalist Shower Design',
        titleAr: 'تصميم دش بسيط وأنيق',
        image: '/images/minimalist_shower.png'
    },
];

export default function Gallery() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>
                    Our Recent Work
                    <span className={styles.arabic}>أعمالنا الأخيرة</span>
                </h1>
                <p>
                    Explore our portfolio of precision ceramic installations.
                    <span className={styles.arabic}>استكشف معرض أعمالنا من تركيبات السيراميك الدقيقة.</span>
                </p>
            </header>

            <div className={styles.grid}>
                {projects.map((project) => (
                    <div key={project.id} className={styles.imageCard}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                style={{ objectFit: 'cover' }}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </div>
                        <div className={styles.imageLabel}>
                            <h3>{project.title}</h3>
                            <span className={styles.arabic}>{project.titleAr}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Instagram Section */}
            <section className={styles.instagramSection}>
                <div className={styles.instagramContent}>
                    <div className={styles.instagramText}>
                        <h2 className={styles.instagramTitle}>
                            <Instagram size={28} />
                            See More on Instagram
                            <span className={styles.arabicHeading}>شاهد المزيد على إنستغرام</span>
                        </h2>
                        <p className={styles.instagramDescription}>
                            Follow us for daily updates, behind-the-scenes, and more stunning projects.
                            <span className={styles.arabic}>تابعنا للحصول على تحديثات يومية، كواليس العمل، والمزيد من المشاريع المذهلة.</span>
                        </p>
                    </div>
                    <a
                        href="https://www.instagram.com/7amza_atia?igsh=YzVwbGluaXpjaDZm&utm_source=qr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.instagramBtn}
                    >
                        <Instagram size={22} />
                        <span>@7amza_atia</span>
                        <ExternalLink size={16} />
                    </a>
                </div>
            </section>
        </div>
    );
}
