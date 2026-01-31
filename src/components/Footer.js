import styles from './Footer.module.css';
import { Phone, Mail, Instagram, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.column}>
                    <h3>CeramicaPro</h3>
                    <p>
                        Professional ceramic tile installation services for home and business.
                        <span className={styles.arabic}>خدمات تركيب بلاط السيراميك الاحترافية للمنازل والأعمال التجارية.</span>
                    </p>
                    <p>
                        Quality craftsmanship guaranteed.
                        <span className={styles.arabic}>جودة الحرفية مضمونة.</span>
                    </p>
                </div>

                <div className={styles.column}>
                    <h3>
                        Contact
                        <span className={styles.arabicHeading}>اتصل بنا</span>
                    </h3>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Phone size={18} /> +212 688 549 810
                    </p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Mail size={18} /> Atia2003hamza@gmail.com
                    </p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <MapPin size={18} />
                        <span>
                            Marrakech, Kalaa des Sraghna, Attaouia
                            <span className={styles.arabic}>مراكش، قلعة السراغنة، العطاوية</span>
                        </span>
                    </p>
                </div>

                {/* Dedicated Instagram Section */}
                <div className={styles.column}>
                    <h3>
                        Follow Us
                        <span className={styles.arabicHeading}>تابعنا</span>
                    </h3>

                    <div className={styles.instagramSection}>
                        <a
                            href="https://www.instagram.com/7amza_atia?igsh=YzVwbGluaXpjaDZm&utm_source=qr"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.instagramCard}
                        >
                            <div className={styles.instagramIconWrapper}>
                                <Instagram size={32} />
                            </div>
                            <div className={styles.instagramInfo}>
                                <span className={styles.instagramHandle}>@7amza_atia</span>
                                <span className={styles.instagramCta}>
                                    See our latest work
                                    <ExternalLink size={14} />
                                </span>
                                <span className={styles.instagramCtaArabic}>شاهد أحدث أعمالنا</span>
                            </div>
                        </a>

                        <p className={styles.socialTagline}>
                            Follow us for exclusive project updates and inspiration!
                            <span className={styles.arabic}>تابعنا للحصول على آخر تحديثات المشاريع والإلهام!</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} CeramicaPro. All rights reserved.
                <span className={styles.arabic}>جميع الحقوق محفوظة.</span>
            </div>
        </footer>
    );
}
