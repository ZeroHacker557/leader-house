import { motion } from 'framer-motion';
import { useLanguage } from '../i18n';

import photo1 from '../images/photo-1.jpg';
import photo2 from '../images/photo-2.jpg';
import photo3 from '../images/photo-3.jpg';
import photo4 from '../images/photo-4.jpg';
import photo6 from '../images/photo-6.jpg';
import photo7 from '../images/photo-7.jpg';
import photo8 from '../images/photo-8.jpg';
import photo9 from '../images/photo-9.jpg';
import photo10 from '../images/photo-10.jpg';
import photo11 from '../images/photo-11.jpg';
import photo12 from '../images/photo-12.jpg';
import photo13 from '../images/photo-13.jpg';

// Split into 3 rows for carousels
const row1 = [photo1, photo2, photo3, photo4];
const row2 = [photo6, photo7, photo8, photo9];
const row3 = [photo10, photo11, photo12, photo13];

interface CarouselRowProps {
    images: string[];
    duration: number;
    reverse?: boolean;
}

function CarouselRow({ images, duration, reverse }: CarouselRowProps) {
    // Duplicate images for seamless infinite loop
    const doubled = [...images, ...images];

    return (
        <div
            style={{
                overflow: 'hidden',
                width: '100%',
                maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
            }}
        >
            <style>{`
                @keyframes scroll-left {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                @keyframes scroll-right {
                    from { transform: translateX(-50%); }
                    to   { transform: translateX(0); }
                }
            `}</style>
            <div
                style={{
                    display: 'flex',
                    gap: 'clamp(12px, 2vw, 20px)',
                    width: 'max-content',
                    animation: `${reverse ? 'scroll-right' : 'scroll-left'} ${duration}s linear infinite`,
                }}
            >
                {doubled.map((src, i) => (
                    <div
                        key={i}
                        style={{
                            flexShrink: 0,
                            width: 'clamp(240px, 28vw, 360px)',
                            aspectRatio: '4 / 3',
                            borderRadius: 16,
                            overflow: 'hidden',
                            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                        }}
                    >
                        <img
                            src={src}
                            alt={`Leader House ${i + 1}`}
                            loading="lazy"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block',
                            }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Gallery() {
    const { t } = useLanguage();
    return (
        <section
            id="gallery"
            style={{
                padding: 'clamp(60px, 10vw, 120px) 0',
                backgroundColor: '#0F1F3A',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-5%',
                    width: 600,
                    height: 600,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }}
            />

            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 64px)' }}
                >
                    <span
                        style={{
                            display: 'inline-block',
                            padding: '8px 20px',
                            fontSize: 14,
                            fontWeight: 600,
                            color: '#F59E0B',
                            backgroundColor: 'rgba(245,158,11,0.1)',
                            borderRadius: 9999,
                            marginBottom: 20,
                            border: '1px solid rgba(245,158,11,0.2)',
                            fontFamily: '"Inter", sans-serif',
                        }}
                    >
                        {t('gallery.badge')}
                    </span>
                    <h2
                        style={{
                            fontFamily: '"Poppins", sans-serif',
                            fontWeight: 800,
                            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
                            color: '#fff',
                            marginBottom: 20,
                            lineHeight: 1.2,
                        }}
                    >
                        {t('gallery.title')}
                    </h2>
                    <p
                        style={{
                            maxWidth: 600,
                            margin: '0 auto',
                            color: 'rgba(255,255,255,0.65)',
                            fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
                            lineHeight: 1.7,
                        }}
                    >
                        {t('gallery.subtitle')}
                    </p>
                </motion.div>
            </div>

            {/* Carousel rows — full bleed */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(12px, 2vw, 20px)' }}>
                <CarouselRow images={row1} duration={30} />
                <CarouselRow images={row2} duration={35} reverse />
                <CarouselRow images={row3} duration={28} />
            </div>
        </section>
    );
}
