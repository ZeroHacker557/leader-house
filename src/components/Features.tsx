import { motion } from 'framer-motion';
import {
    HiOutlineLightBulb,
    HiOutlineUserGroup,
    HiOutlineChartBar,
    HiOutlineSparkles,
} from 'react-icons/hi';
import type { IconType } from 'react-icons';
import { useLanguage } from '../i18n';

interface Feature {
    icon: IconType;
    titleKey: string;
    descKey: string;
}

const featureItems: Feature[] = [
    { icon: HiOutlineLightBulb, titleKey: 'features.f1.title', descKey: 'features.f1.desc' },
    { icon: HiOutlineUserGroup, titleKey: 'features.f2.title', descKey: 'features.f2.desc' },
    { icon: HiOutlineChartBar, titleKey: 'features.f3.title', descKey: 'features.f3.desc' },
    { icon: HiOutlineSparkles, titleKey: 'features.f4.title', descKey: 'features.f4.desc' },
];

export default function Features() {
    const { t } = useLanguage();

    return (
        <section
            id="features"
            style={{ padding: 'clamp(60px, 10vw, 120px) 0', backgroundColor: '#F8FAFC', position: 'relative', overflow: 'hidden' }}
        >
            {/* Subtle background accent */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 800,
                    height: 800,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(26,54,93,0.04) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }}
            />

            <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)', position: 'relative' }}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: 80 }}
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
                        {t('features.badge')}
                    </span>
                    <h2
                        style={{
                            fontFamily: '"Poppins", sans-serif',
                            fontWeight: 800,
                            fontSize: 'clamp(1.875rem, 4vw, 3rem)',
                            color: '#0F1F3A',
                            marginBottom: 20,
                            lineHeight: 1.2,
                        }}
                    >
                        {t('features.title')}
                    </h2>
                    <p
                        style={{
                            maxWidth: 600,
                            margin: '0 auto',
                            color: '#64748B',
                            fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
                            lineHeight: 1.7,
                        }}
                    >
                        {t('features.subtitle')}
                    </p>
                </motion.div>

                {/* Feature cards grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                        gap: 'clamp(16px, 4vw, 28px)',
                    }}
                >
                    {featureItems.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.titleKey}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -10, boxShadow: '0 25px 60px -12px rgba(26,54,93,0.18)' }}
                                style={{
                                    background: '#fff',
                                    borderRadius: 20,
                                    padding: 'clamp(24px, 5vw, 40px) clamp(20px, 4vw, 36px)',
                                    border: '1px solid #E2E8F0',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                                    cursor: 'default',
                                    transition: 'border-color 0.3s',
                                }}
                            >
                                <div
                                    style={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 16,
                                        background: 'linear-gradient(135deg, #1A365D 0%, #234781 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: 24,
                                        boxShadow: '0 8px 24px rgba(26,54,93,0.2)',
                                    }}
                                >
                                    <Icon style={{ fontSize: 26, color: '#F59E0B' }} />
                                </div>
                                <h3
                                    style={{
                                        fontFamily: '"Poppins", sans-serif',
                                        fontWeight: 700,
                                        fontSize: 20,
                                        color: '#0F1F3A',
                                        marginBottom: 12,
                                    }}
                                >
                                    {t(feature.titleKey)}
                                </h3>
                                <p
                                    style={{
                                        color: '#64748B',
                                        fontSize: 15,
                                        lineHeight: 1.7,
                                    }}
                                >
                                    {t(feature.descKey)}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
