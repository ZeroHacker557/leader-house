import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiStar, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { useLanguage } from '../i18n';

interface TestimonialDef {
    nameKey: string;
    roleKey: string;
    textKey: string;
    stars: number;
    initials: string;
    color: string;
}

const testimonialDefs: TestimonialDef[] = [
    { nameKey: 'testimonials.t1.name', roleKey: 'testimonials.t1.role', textKey: 'testimonials.t1.text', stars: 5, initials: 'DK', color: '#3B82F6' },
    { nameKey: 'testimonials.t2.name', roleKey: 'testimonials.t2.role', textKey: 'testimonials.t2.text', stars: 5, initials: 'SR', color: '#10B981' },
    { nameKey: 'testimonials.t3.name', roleKey: 'testimonials.t3.role', textKey: 'testimonials.t3.text', stars: 5, initials: 'NT', color: '#8B5CF6' },
    { nameKey: 'testimonials.t4.name', roleKey: 'testimonials.t4.role', textKey: 'testimonials.t4.text', stars: 5, initials: 'UM', color: '#F59E0B' },
];

export default function Testimonials() {
    const { t } = useLanguage();
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent((prev) => (prev + 1) % testimonialDefs.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goPrev = () => {
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + testimonialDefs.length) % testimonialDefs.length);
    };

    const goNext = () => {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % testimonialDefs.length);
    };

    const td = testimonialDefs[current];

    const variants = {
        enter: (d: number) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? -200 : 200, opacity: 0 }),
    };

    return (
        <section
            id="testimonials"
            style={{
                padding: 'clamp(60px, 10vw, 120px) 0',
                background: 'linear-gradient(180deg, #fff 0%, #F8FAFC 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div style={{ position: 'absolute', top: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: -100, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)', position: 'relative' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 64px)' }}
                >
                    <span
                        style={{
                            display: 'inline-block', padding: '8px 20px', fontSize: 14, fontWeight: 600,
                            color: '#F59E0B', backgroundColor: 'rgba(245,158,11,0.08)', borderRadius: 9999,
                            marginBottom: 20, border: '1px solid rgba(245,158,11,0.15)', fontFamily: '"Inter", sans-serif',
                        }}
                    >
                        {t('testimonials.badge')}
                    </span>
                    <h2 style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 800, fontSize: 'clamp(1.875rem, 4vw, 3rem)', color: '#0F1F3A', marginBottom: 20, lineHeight: 1.2 }}>
                        {t('testimonials.title')}
                    </h2>
                    <p style={{ maxWidth: 560, margin: '0 auto', color: '#64748B', fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: 1.7 }}>
                        {t('testimonials.subtitle')}
                    </p>
                </motion.div>

                <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', minHeight: 280 }}>
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={current}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                                background: '#fff', borderRadius: 24, padding: 'clamp(28px, 5vw, 48px)',
                                boxShadow: '0 8px 40px rgba(0,0,0,0.06)', border: '1px solid #E2E8F0', textAlign: 'center',
                            }}
                        >
                            <div style={{ fontSize: 64, fontFamily: 'Georgia, serif', color: 'rgba(245,158,11,0.2)', lineHeight: '0.8', marginBottom: 16, userSelect: 'none' }}>
                                &ldquo;
                            </div>
                            <p style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', lineHeight: 1.8, color: '#334155', marginBottom: 28, fontStyle: 'italic' }}>
                                {t(td.textKey)}
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 20 }}>
                                {Array.from({ length: td.stars }).map((_, i) => (
                                    <HiStar key={i} style={{ color: '#F59E0B', fontSize: 22 }} />
                                ))}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                                <div
                                    style={{
                                        width: 48, height: 48, borderRadius: '50%',
                                        background: `linear-gradient(135deg, ${td.color}, ${td.color}cc)`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#fff', fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 16,
                                        boxShadow: `0 4px 16px ${td.color}33`,
                                    }}
                                >
                                    {td.initials}
                                </div>
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 600, fontSize: 16, color: '#0F1F3A' }}>
                                        {t(td.nameKey)}
                                    </div>
                                    <div style={{ fontSize: 13, color: '#94A3B8' }}>
                                        {t(td.roleKey)}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation arrows */}
                    <button
                        onClick={goPrev}
                        style={{
                            position: 'absolute', left: 'clamp(-16px, -3vw, -28px)', top: '50%', transform: 'translateY(-50%)',
                            width: 48, height: 48, borderRadius: '50%', background: '#fff', border: '1px solid #E2E8F0',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: '#0F1F3A', transition: 'all 0.3s', zIndex: 5,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#F59E0B'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0F1F3A'; }}
                    >
                        <HiChevronLeft size={22} />
                    </button>
                    <button
                        onClick={goNext}
                        style={{
                            position: 'absolute', right: 'clamp(-16px, -3vw, -28px)', top: '50%', transform: 'translateY(-50%)',
                            width: 48, height: 48, borderRadius: '50%', background: '#fff', border: '1px solid #E2E8F0',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', color: '#0F1F3A', transition: 'all 0.3s', zIndex: 5,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#F59E0B'; e.currentTarget.style.color = '#fff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0F1F3A'; }}
                    >
                        <HiChevronRight size={22} />
                    </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
                    {testimonialDefs.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                            style={{
                                width: i === current ? 32 : 10, height: 10, borderRadius: 999,
                                background: i === current ? '#F59E0B' : '#CBD5E1', border: 'none',
                                cursor: 'pointer', transition: 'all 0.3s',
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
