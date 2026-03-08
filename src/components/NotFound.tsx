import { motion } from 'framer-motion';
import { HiOutlineHome } from 'react-icons/hi';
import { useLanguage } from '../i18n';

export default function NotFound() {
    const { lang } = useLanguage();

    const text = {
        title: { uz: 'Sahifa topilmadi', ru: 'Страница не найдена' },
        desc: {
            uz: "Siz qidirayotgan sahifa o'chirilgan yoki ko'chirilgan bo'lishi mumkin.",
            ru: 'Возможно, запрашиваемая вами страница была удалена или перемещена.',
        },
        btn: { uz: 'Bosh sahifaga qaytish', ru: 'Вернуться на главную' },
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #0F1F3A 0%, #1A365D 40%, #234781 100%)',
                color: '#fff',
                padding: 20,
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background decorations */}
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
            </div>

            <div style={{ position: 'relative', zIndex: 10, maxWidth: 500 }}>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    style={{
                        fontSize: 'clamp(6rem, 15vw, 9rem)',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 900,
                        lineHeight: 1,
                        margin: 0,
                        background: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
                        WebkitBackgroundClip: 'text',
                        color: 'transparent',
                        textShadow: '0 20px 40px rgba(245,158,11,0.3)',
                    }}
                >
                    404
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                        fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 700,
                        marginTop: 10,
                        marginBottom: 16,
                    }}
                >
                    {text.title[lang]}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{
                        fontSize: 16,
                        color: 'rgba(255,255,255,0.7)',
                        lineHeight: 1.6,
                        marginBottom: 40,
                    }}
                >
                    {text.desc[lang]}
                </motion.p>

                <motion.a
                    href="/"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '16px 32px',
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        borderRadius: 14,
                        color: '#fff',
                        textDecoration: 'none',
                        fontFamily: '"Poppins", sans-serif',
                        fontWeight: 600,
                        fontSize: 16,
                        transition: 'background 0.3s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                >
                    <HiOutlineHome size={22} />
                    {text.btn[lang]}
                </motion.a>
            </div>
        </div>
    );
}
