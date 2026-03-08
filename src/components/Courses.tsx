import { motion } from 'framer-motion';
import {
    HiOutlineChatAlt2,
    HiOutlineGlobeAlt,
    HiOutlineHeart,
    HiOutlineCalculator,
    HiOutlineLightBulb,
    HiOutlineQuestionMarkCircle,
} from 'react-icons/hi';
import type { IconType } from 'react-icons';
import { useLanguage } from '../i18n';

interface Course {
    icon: IconType;
    titleKey: string;
    subtitleKey?: string;
    descKey: string;
    gradientFrom: string;
    gradientTo: string;
}

const courses: Course[] = [
    {
        icon: HiOutlineChatAlt2,
        titleKey: 'courses.c1.title',
        subtitleKey: 'courses.c1.subtitle',
        descKey: 'courses.c1.desc',
        gradientFrom: '#3B82F6',
        gradientTo: '#4F46E5',
    },
    {
        icon: HiOutlineGlobeAlt,
        titleKey: 'courses.c2.title',
        descKey: 'courses.c2.desc',
        gradientFrom: '#8B5CF6',
        gradientTo: '#7C3AED',
    },
    {
        icon: HiOutlineHeart,
        titleKey: 'courses.c3.title',
        descKey: 'courses.c3.desc',
        gradientFrom: '#F43F5E',
        gradientTo: '#EC4899',
    },
    {
        icon: HiOutlineCalculator,
        titleKey: 'courses.c4.title',
        subtitleKey: 'courses.c4.subtitle',
        descKey: 'courses.c4.desc',
        gradientFrom: '#10B981',
        gradientTo: '#0D9488',
    },
    {
        icon: HiOutlineLightBulb,
        titleKey: 'courses.c5.title',
        descKey: 'courses.c5.desc',
        gradientFrom: '#F59E0B',
        gradientTo: '#EA580C',
    },
    {
        icon: HiOutlineQuestionMarkCircle,
        titleKey: 'courses.c6.title',
        descKey: 'courses.c6.desc',
        gradientFrom: '#06B6D4',
        gradientTo: '#0284C7',
    },
];

export default function Courses() {
    const { t } = useLanguage();

    return (
        <section
            id="courses"
            style={{
                padding: 'clamp(60px, 10vw, 120px) 0',
                background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    top: -200,
                    right: -200,
                    width: 600,
                    height: 600,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)',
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
                        {t('courses.badge')}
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
                        {t('courses.title')}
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
                        {t('courses.subtitle')}
                    </p>
                </motion.div>

                {/* Course cards grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                        gap: 'clamp(16px, 4vw, 28px)',
                    }}
                >
                    {courses.map((course, index) => {
                        const Icon = course.icon;
                        return (
                            <motion.div
                                key={course.titleKey}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ y: -8, boxShadow: '0 25px 60px -12px rgba(0,0,0,0.12)' }}
                                style={{
                                    background: '#fff',
                                    borderRadius: 20,
                                    overflow: 'hidden',
                                    border: '1px solid #E2E8F0',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                                    cursor: 'default',
                                    transition: 'box-shadow 0.3s, border-color 0.3s',
                                }}
                            >
                                {/* Top accent bar */}
                                <div
                                    style={{
                                        height: 5,
                                        background: `linear-gradient(90deg, ${course.gradientFrom}, ${course.gradientTo})`,
                                    }}
                                />
                                <div style={{ padding: 'clamp(24px, 5vw, 36px) clamp(20px, 4vw, 32px)', position: 'relative', overflow: 'hidden' }}>
                                    {/* Decorative background blob */}
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: -30,
                                            right: -30,
                                            width: 120,
                                            height: 120,
                                            borderRadius: '50%',
                                            background: `linear-gradient(135deg, ${course.gradientFrom}12, ${course.gradientTo}08)`,
                                            pointerEvents: 'none',
                                        }}
                                    />
                                    <div
                                        style={{
                                            width: 64,
                                            height: 64,
                                            borderRadius: 16,
                                            background: `linear-gradient(135deg, ${course.gradientFrom}, ${course.gradientTo})`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginBottom: 20,
                                            boxShadow: `0 8px 24px ${course.gradientFrom}33`,
                                        }}
                                    >
                                        <Icon style={{ fontSize: 26, color: '#fff' }} />
                                    </div>

                                    <h3
                                        style={{
                                            fontFamily: '"Poppins", sans-serif',
                                            fontWeight: 700,
                                            fontSize: 22,
                                            color: '#0F1F3A',
                                            marginBottom: 0,
                                        }}
                                    >
                                        {t(course.titleKey)}
                                    </h3>

                                    {course.subtitleKey && (
                                        <span
                                            style={{
                                                display: 'inline-block',
                                                marginTop: 8,
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: course.gradientFrom,
                                                background: `${course.gradientFrom}12`,
                                                padding: '4px 12px',
                                                borderRadius: 8,
                                                letterSpacing: '0.02em',
                                            }}
                                        >
                                            {t(course.subtitleKey)}
                                        </span>
                                    )}

                                    <p
                                        style={{
                                            marginTop: 14,
                                            fontSize: 14,
                                            lineHeight: 1.6,
                                            color: '#64748B',
                                        }}
                                    >
                                        {t(course.descKey)}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
