import styles from './page.module.css';
import { Phone, Mail, Instagram, MapPin, ExternalLink } from 'lucide-react';

export default function Contact() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>
                    Get in Touch
                    <span className={styles.arabic}>تواصل معنا</span>
                </h1>
                <p>
                    Ready to start your project? Contact us today for a free consultation.
                    <span className={styles.arabic}>هل أنت مستعد لبدء مشروعك؟ تواصل معنا اليوم للحصول على استشارة مجانية.</span>
                </p>
            </header>

            <div className={styles.contentWrapper}>
                <div className={styles.infoCard}>
                    <div className={styles.infoItem}>
                        <Phone className="text-accent" />
                        <div>
                            <span className={styles.label}>
                                Phone:
                                <span className={styles.arabicLabel}>الهاتف:</span>
                            </span>
                            <span>+212 688 549 810</span>
                        </div>
                        <Phone className="text-accent" />
                        <div>
                            <span className={styles.label}>
                                Phone:
                                <span className={styles.arabicLabel}>الهاتف:</span>
                            </span>
                            <span>+212 607 291 856</span>
                        </div>
                    </div>

                    <div className={styles.infoItem}>
                        <Mail className="text-accent" />
                        <div>
                            <span className={styles.label}>
                                Email:
                                <span className={styles.arabicLabel}>البريد الإلكتروني:</span>
                            </span>
                            <span>Atia2003hamza@gmail.com</span>
                        </div>
                    </div>

                    <div className={styles.infoItem}>
                        <MapPin className="text-accent" />
                        <div>
                            <span className={styles.label}>
                                Location:
                                <span className={styles.arabicLabel}>الموقع:</span>
                            </span>
                            <span>
                                Marrakech, Kalaa des Sraghna, Attaouia
                                <span className={styles.arabicSmall}>مراكش، قلعة السراغنة، العطاوية</span>
                            </span>
                        </div>
                    </div>

                    {/* Dedicated Instagram Section */}
                    <div className={styles.instagramSection}>
                        <h3 className={styles.instagramTitle}>
                            <Instagram size={20} />
                            Follow Us on Instagram
                            <span className={styles.arabicLabel}>تابعنا على إنستغرام</span>
                        </h3>
                        <a
                            href="https://www.instagram.com/7amza_atia?igsh=YzVwbGluaXpjaDZm&utm_source=qr"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.instagramCard}
                        >
                            <div className={styles.instagramIconWrapper}>
                                <Instagram size={28} />
                            </div>
                            <div className={styles.instagramContent}>
                                <span className={styles.instagramHandle}>@CeramicaPro</span>
                                <span className={styles.instagramCta}>
                                    View our latest projects
                                    <ExternalLink size={14} />
                                </span>
                                <span className={styles.instagramCtaArabic}>شاهد أحدث مشاريعنا</span>
                            </div>
                        </a>
                    </div>
                </div>

                <form className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">
                            Name
                            <span className={styles.arabicLabel}>الاسم</span>
                        </label>
                        <input type="text" id="name" className={styles.input} placeholder="Your Name / اسمك" />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email">
                            Email
                            <span className={styles.arabicLabel}>البريد الإلكتروني</span>
                        </label>
                        <input type="email" id="email" className={styles.input} placeholder="your@email.com" />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="message">
                            Message
                            <span className={styles.arabicLabel}>الرسالة</span>
                        </label>
                        <textarea id="message" className={styles.textarea} placeholder="Tell us about your project... / أخبرنا عن مشروعك..."></textarea>
                    </div>

                    <button type="button" className={styles.submitBtn}>
                        Send Message
                        <span className={styles.arabicBtn}>إرسال الرسالة</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
