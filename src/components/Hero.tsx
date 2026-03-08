import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineArrowRight } from 'react-icons/hi';
import { useLanguage } from '../i18n';

interface HeroProps {
    onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
    const { t } = useLanguage();
    return (
        <section
            id="hero"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #0F1F3A 0%, #1A365D 40%, #234781 100%)',
            }}
        >
            {/* Animated background decorations */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                <motion.div
                    animate={{ x: [0, 30, -20, 0], y: [0, -40, 20, 0], scale: [1, 1.1, 0.95, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    style={{
                        position: 'absolute', top: -128, right: -128,
                        width: 500, height: 500, borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
                    }}
                />
                <motion.div
                    animate={{ x: [0, -20, 30, 0], y: [0, 30, -20, 0], scale: [1, 0.9, 1.15, 1] }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    style={{
                        position: 'absolute', bottom: -160, left: -160,
                        width: 600, height: 600, borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
                    }}
                />

                {/* Floating geometric shapes */}
                <motion.div
                    animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    style={{
                        position: 'absolute', top: '20%', left: '8%',
                        width: 80, height: 80, border: '2px solid rgba(255,255,255,0.1)', borderRadius: 20,
                    }}
                />
                <motion.div
                    animate={{ y: [20, -20, 20], rotate: [360, 180, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    style={{
                        position: 'absolute', top: '30%', right: '12%',
                        width: 56, height: 56, border: '2px solid rgba(255,255,255,0.06)', borderRadius: '50%',
                    }}
                />
                <motion.div
                    animate={{ y: [-15, 25, -15], x: [-10, 10, -10] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                    style={{
                        position: 'absolute', bottom: '25%', right: '20%',
                        width: 40, height: 40, background: 'rgba(245,158,11,0.1)', borderRadius: 10, transform: 'rotate(45deg)',
                    }}
                />

                {/* Subtle grid */}
                <div
                    style={{
                        position: 'absolute', inset: 0, opacity: 0.03,
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
                        backgroundSize: '80px 80px',
                    }}
                />
            </div>

            {/* Content */}
            <div
                style={{
                    position: 'relative', zIndex: 10,
                    maxWidth: 960, margin: '0 auto', padding: 'clamp(80px, 15vw, 140px) 20px clamp(60px, 10vw, 120px)',
                    textAlign: 'center',
                }}
            >
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: 10,
                        padding: '10px 22px', borderRadius: 9999,
                        background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                        color: 'rgba(255,255,255,0.9)', fontSize: 15, fontWeight: 500,
                        marginBottom: 40,
                    }}
                >
                    <HiOutlineAcademicCap style={{ color: '#F59E0B', fontSize: 22 }} />
                    <span>{t('hero.badge')}</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    style={{
                        fontFamily: '"Poppins", sans-serif', fontWeight: 800,
                        color: '#fff', lineHeight: 1.08, marginBottom: 32,
                        fontSize: 'clamp(2.25rem, 8vw, 5rem)',
                    }}
                >
                    {t('hero.title1')}
                    <br />
                    <span
                        style={{
                            color: 'transparent',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            backgroundImage: 'linear-gradient(90deg, #F59E0B, #FBBF24)',
                        }}
                    >
                        Leader House
                    </span>{' '}
                    {t('hero.title3')}
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    style={{
                        maxWidth: 640, margin: '0 auto',
                        color: 'rgba(255,255,255,0.65)', fontSize: 'clamp(0.9375rem, 4vw, 1.25rem)',
                        lineHeight: 1.7, marginBottom: 48,
                    }}
                >
                    {t('hero.subtitle')}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 }}
                    style={{
                        display: 'flex', flexWrap: 'wrap',
                        alignItems: 'center', justifyContent: 'center', gap: 'clamp(12px, 3vw, 20px)',
                        marginBottom: 80,
                    }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(245, 158, 11, 0.35)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onOpenModal}
                        style={{
                            padding: '18px 40px',
                            background: 'linear-gradient(90deg, #F59E0B, #D97706)',
                            color: '#0F1F3A', fontFamily: '"Poppins", sans-serif',
                            fontWeight: 700, fontSize: 18, borderRadius: 16,
                            boxShadow: '0 12px 32px rgba(245,158,11,0.25)',
                            display: 'flex', alignItems: 'center', gap: 12,
                            cursor: 'pointer', border: 'none',
                        }}
                    >
                        {t('hero.cta')}
                        <HiOutlineArrowRight style={{ fontSize: 20 }} />
                    </motion.button>
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#courses"
                        style={{
                            padding: '18px 40px',
                            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)',
                            color: '#fff', fontFamily: '"Poppins", sans-serif',
                            fontWeight: 600, fontSize: 18, borderRadius: 16,
                            display: 'flex', alignItems: 'center', gap: 8,
                            textDecoration: 'none', cursor: 'pointer',
                            transition: 'background 0.3s',
                        }}
                    >
                        {t('hero.courses')}
                    </motion.a>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.0 }}
                    style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                        gap: 'clamp(16px, 4vw, 32px)', maxWidth: 500, margin: '0 auto',
                    }}
                >
                    {[
                        { value: '500+', label: t('hero.stat.students') },
                        { value: '10+', label: t('hero.stat.teachers') },
                        { value: '100%', label: t('hero.stat.readiness') },
                    ].map((stat) => (
                        <div key={stat.label} style={{ textAlign: 'center' }}>
                            <div
                                style={{
                                    fontFamily: '"Poppins", sans-serif',
                                    fontWeight: 800, fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                                    color: '#F59E0B', marginBottom: 8,
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom gradient fade */}
            <div
                style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0, height: 160,
                    background: 'linear-gradient(to top, #F8FAFC, transparent)',
                }}
            />
        </section>
    );
}
