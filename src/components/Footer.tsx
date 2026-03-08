import { HiOutlinePhone } from 'react-icons/hi';
import { FaTelegramPlane, FaInstagram } from 'react-icons/fa';
import logoImg from '../images/logo.jpg';
import { useLanguage } from '../i18n';

const socials = [
    { icon: FaTelegramPlane, href: 'https://t.me/leaderHouse', label: 'Telegram' },
    { icon: FaInstagram, href: 'https://www.instagram.com/leader_house/', label: 'Instagram' },
];

export default function Footer() {
    const { t } = useLanguage();
    return (
        <footer
            id="footer"
            style={{ backgroundColor: '#0F1F3A', color: '#fff' }}
        >
            <div
                style={{
                    maxWidth: 1280,
                    margin: '0 auto',
                    padding: 'clamp(40px, 8vw, 80px) clamp(16px, 4vw, 32px)',
                }}
            >
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                        gap: 'clamp(32px, 6vw, 56px)',
                    }}
                >
                    {/* Brand */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                            <img
                                src={logoImg}
                                alt="Leader House logo"
                                style={{
                                    width: 48, height: 48, borderRadius: 14,
                                    objectFit: 'cover',
                                    boxShadow: '0 8px 24px rgba(245,158,11,0.3)',
                                }}
                            />
                            <span
                                style={{
                                    fontFamily: '"Poppins", sans-serif',
                                    fontWeight: 700,
                                    fontSize: 24,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                Leader<span style={{ color: '#F59E0B' }}>House</span>
                            </span>
                        </div>
                        <p
                            style={{
                                color: 'rgba(255,255,255,0.55)',
                                fontSize: 15,
                                lineHeight: 1.7,
                                maxWidth: 300,
                            }}
                        >
                            {t('footer.desc')}
                        </p>
                    </div>

                    {/* Contact info */}
                    <div>
                        <h3
                            style={{
                                fontFamily: '"Poppins", sans-serif',
                                fontWeight: 600,
                                fontSize: 20,
                                marginBottom: 24,
                                color: '#F59E0B',
                            }}
                        >
                            {t('footer.contact')}
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
                                <HiOutlinePhone style={{ color: '#F59E0B', fontSize: 22, flexShrink: 0 }} />
                                <a href="tel:+998999020604" style={{ color: 'inherit', textDecoration: 'none' }}>
                                    +998 99 902 06 04
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social links */}
                    <div>
                        <h3
                            style={{
                                fontFamily: '"Poppins", sans-serif',
                                fontWeight: 600,
                                fontSize: 20,
                                marginBottom: 24,
                                color: '#F59E0B',
                            }}
                        >
                            {t('footer.social')}
                        </h3>
                        <div style={{ display: 'flex', gap: 16 }}>
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: 14,
                                        backgroundColor: 'rgba(255,255,255,0.08)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'rgba(255,255,255,0.6)',
                                        fontSize: 20,
                                        cursor: 'pointer',
                                        transition: 'all 0.3s',
                                        textDecoration: 'none',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = '#F59E0B';
                                        e.currentTarget.style.color = '#0F1F3A';
                                        e.currentTarget.style.transform = 'scale(1.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
                                        e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                                        e.currentTarget.style.transform = 'scale(1)';
                                    }}
                                >
                                    <social.icon />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Google Maps */}
                <div
                    style={{
                        marginTop: 'clamp(32px, 6vw, 56px)',
                        borderRadius: 20,
                        overflow: 'hidden',
                        border: '1px solid rgba(255,255,255,0.1)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    }}
                >
                    <iframe
                        title="Leader House joylashuvi"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1497.5!2d69.287889!3d41.376194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDIyJzM0LjMiTiA2OcKwMTcnMTYuNCJF!5e0!3m2!1sen!2s!4v1700000000000"
                        width="100%"
                        height="280"
                        style={{ border: 0, display: 'block', filter: 'brightness(0.85) contrast(1.1)' }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>

                {/* Divider + copyright */}
                <div
                    style={{
                        marginTop: 64,
                        paddingTop: 32,
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 16,
                    }}
                >
                    <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>
                        &copy; {new Date().getFullYear()} Leader House. {t('footer.copyright')}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>
                        {t('footer.tagline')}
                    </p>
                </div>
            </div>
        </footer>
    );
}
