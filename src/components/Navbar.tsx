import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import logoImg from '../images/logo.jpg';
import { useLanguage } from '../i18n';

interface NavbarProps {
    onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
    const { t, lang, toggleLang } = useLanguage();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { label: t('nav.home'), href: '#hero' },
        { label: t('nav.features'), href: '#features' },
        { label: t('nav.gallery'), href: '#gallery' },
        { label: t('nav.courses'), href: '#courses' },
        { label: t('nav.contact'), href: '#footer' },
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0,
                zIndex: 50,
                transition: 'all 0.5s',
                background: scrolled ? 'rgba(15,31,58,0.92)' : 'transparent',
                backdropFilter: scrolled ? 'blur(20px)' : 'none',
                WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
                boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.15)' : 'none',
            }}
        >
            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
                <div
                    style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        height: 80,
                    }}
                >
                    {/* Logo */}
                    <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
                        <img
                            src={logoImg}
                            alt="Leader House logo"
                            style={{
                                width: 44, height: 44, borderRadius: 14,
                                objectFit: 'cover',
                                boxShadow: '0 6px 20px rgba(245,158,11,0.3)',
                            }}
                        />
                        <span style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 22, color: '#fff', letterSpacing: '-0.02em' }}>
                            Leader<span style={{ color: '#F59E0B' }}>House</span>
                        </span>
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex" style={{ alignItems: 'center', gap: 8 }}>
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                style={{
                                    padding: '10px 20px', fontSize: 15, fontWeight: 500,
                                    color: 'rgba(255,255,255,0.75)', textDecoration: 'none',
                                    borderRadius: 12, transition: 'color 0.3s',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.color = '#F59E0B'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Language toggle + Desktop CTA */}
                    <div className="hidden md:flex" style={{ alignItems: 'center', gap: 12 }}>
                        <button
                            onClick={toggleLang}
                            style={{
                                padding: '8px 14px',
                                background: 'rgba(255,255,255,0.1)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: 10,
                                color: '#fff',
                                fontFamily: '"Inter", sans-serif',
                                fontWeight: 600,
                                fontSize: 13,
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                letterSpacing: '0.03em',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(245,158,11,0.2)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                        >
                            {lang === 'uz' ? 'RU' : 'UZ'}
                        </button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onOpenModal}
                            style={{
                                padding: '12px 28px',
                                background: 'linear-gradient(90deg, #F59E0B, #D97706)',
                                color: '#0F1F3A', fontFamily: '"Poppins", sans-serif',
                                fontWeight: 700, fontSize: 15, borderRadius: 14,
                                boxShadow: '0 6px 20px rgba(245,158,11,0.25)',
                                border: 'none', cursor: 'pointer',
                            }}
                        >
                            Yozilish
                        </motion.button>
                    </div>

                    {/* Mobile burger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden"
                        style={{
                            color: '#fff', padding: 10, borderRadius: 12,
                            background: 'transparent', border: 'none', cursor: 'pointer',
                        }}
                    >
                        {mobileOpen ? <HiX size={26} /> : <HiOutlineMenuAlt3 size={26} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden"
                        style={{
                            background: 'rgba(15,31,58,0.95)',
                            backdropFilter: 'blur(20px)',
                            borderTop: '1px solid rgba(255,255,255,0.1)',
                            overflow: 'hidden',
                        }}
                    >
                        <div style={{ padding: '24px 24px 28px' }}>
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    style={{
                                        display: 'block', padding: '14px 20px', color: 'rgba(255,255,255,0.8)',
                                        textDecoration: 'none', borderRadius: 12, fontWeight: 500,
                                        fontSize: 16, transition: 'color 0.3s',
                                    }}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <button
                                onClick={() => { setMobileOpen(false); onOpenModal(); }}
                                style={{
                                    width: '100%', marginTop: 16, padding: '16px 24px',
                                    background: 'linear-gradient(90deg, #F59E0B, #D97706)',
                                    color: '#0F1F3A', fontFamily: '"Poppins", sans-serif',
                                    fontWeight: 700, fontSize: 16, borderRadius: 14,
                                    boxShadow: '0 6px 20px rgba(245,158,11,0.25)',
                                    border: 'none', cursor: 'pointer',
                                }}
                            >
                                {t('nav.cta')}
                            </button>
                            <button
                                onClick={toggleLang}
                                style={{
                                    width: '100%', marginTop: 10, padding: '14px 24px',
                                    background: 'rgba(255,255,255,0.08)',
                                    border: '1px solid rgba(255,255,255,0.15)',
                                    color: '#fff', fontFamily: '"Inter", sans-serif',
                                    fontWeight: 600, fontSize: 15, borderRadius: 14,
                                    cursor: 'pointer',
                                }}
                            >
                                {lang === 'uz' ? '🇷🇺 Русский' : '🇺🇿 O\'zbekcha'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
