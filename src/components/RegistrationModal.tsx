import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineX, HiOutlineUser, HiOutlineUsers, HiOutlinePhone } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useLanguage } from '../i18n';

// ========== TELEGRAM CONFIG ==========
const BOT_TOKEN = '8626862217:AAEsfCFPLykFJJxkhhckuROmQ37_eYxJ-Cc';
const ADMIN_CHAT_IDS = ['1474755168', '7203124812'];
// ======================================

interface RegistrationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const inputStyle: React.CSSProperties = {
    width: '100%',
    paddingLeft: 44,
    paddingRight: 16,
    paddingTop: 14,
    paddingBottom: 14,
    borderRadius: 14,
    border: '1px solid #E2E8F0',
    outline: 'none',
    fontSize: 15,
    color: '#0F1F3A',
    fontFamily: '"Inter", sans-serif',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    background: '#fff',
    boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 14,
    fontWeight: 600,
    color: '#0F1F3A',
    marginBottom: 8,
};

const iconStyle: React.CSSProperties = {
    position: 'absolute',
    left: 14,
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#94A3B8',
    fontSize: 20,
};

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
    const { t } = useLanguage();
    const [studentName, setStudentName] = useState('');
    const [parentName, setParentName] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    const resetForm = () => {
        setStudentName('');
        setParentName('');
        setPhone('');
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!studentName.trim() || !parentName.trim() || !phone.trim()) {
            toast.error(t('modal.error'));
            return;
        }

        setLoading(true);

        const message =
            `🎓 <b>Yangi ro'yxatdan o'tish!</b>\n\n` +
            `👤 <b>Bola ismi:</b> ${studentName}\n` +
            `👥 <b>Ota-onaning ismi:</b> ${parentName}\n` +
            `📞 <b>Telefon raqami:</b> ${phone}\n\n` +
            `📅 <b>Sana:</b> ${new Date().toLocaleString('uz-UZ')}\n` +
            `🏫 <i>Leader House — Ta'lim Markazi</i>`;

        try {
            // Send to all admins concurrently and track results
            const results = await Promise.allSettled(
                ADMIN_CHAT_IDS.map(async (chatId) => {
                    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            chat_id: chatId,
                            text: message,
                            parse_mode: 'HTML',
                        }),
                    });

                    const data = await res.json();
                    if (!res.ok) {
                        throw new Error(data.description || 'Telegram API xatosi');
                    }
                    return data;
                })
            );

            // Check if at least one message was successfully sent
            const isSuccess = results.some((r) => r.status === 'fulfilled');
            const hasErrors = results.some((r) => r.status === 'rejected');

            if (isSuccess) {
                toast.success(t('modal.success'), {
                    duration: 5000,
                    icon: '🎉',
                });
                if (hasErrors) {
                    console.warn('Some admins did not receive the message. Ensure all admins have started the bot.');
                }
                resetForm();
                onClose();
            } else {
                // All failed (likely because neither admin has started the bot)
                console.error('Telegram API xatosi:', results);
                toast.error(t('modal.error'), {
                    duration: 4000,
                });
            }
        } catch (error) {
            console.error('Network xatosi:', error);
            toast.error(t('modal.error'), {
                duration: 4000,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={onClose}
                    style={{
                        position: 'fixed', inset: 0, zIndex: 100,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        padding: 16,
                    }}
                >
                    {/* Backdrop */}
                    <div
                        style={{
                            position: 'absolute', inset: 0,
                            background: 'rgba(15,31,58,0.6)',
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                        }}
                    />

                    {/* Modal card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            position: 'relative', width: '100%', maxWidth: 460,
                            maxHeight: 'calc(100vh - 32px)', overflowY: 'auto',
                            background: '#fff', borderRadius: 24,
                            boxShadow: '0 32px 64px rgba(0,0,0,0.2)',
                            boxSizing: 'border-box',
                        }}
                    >
                        {/* Top accent */}
                        <div style={{ height: 5, background: 'linear-gradient(90deg, #F59E0B, #FBBF24, #F59E0B)' }} />

                        {/* Header */}
                        <div style={{ padding: '24px 24px 8px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                            <div>
                                <h3 style={{ fontFamily: '"Poppins", sans-serif', fontWeight: 700, fontSize: 24, color: '#0F1F3A', marginBottom: 6 }}>
                                    {t('modal.title')}
                                </h3>
                                <p style={{ color: '#94A3B8', fontSize: 14, marginTop: 6 }}>
                                    {t('modal.subtitle')}
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                style={{
                                    padding: 8, borderRadius: 12, background: 'transparent',
                                    border: 'none', cursor: 'pointer', color: '#94A3B8',
                                    transition: 'background 0.3s, color 0.3s',
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = '#F1F5F9'; e.currentTarget.style.color = '#0F1F3A'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8'; }}
                            >
                                <HiOutlineX size={22} />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} style={{ padding: '16px 24px 24px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                {/* Student name */}
                                <div>
                                    <label style={labelStyle}>{t('modal.childName')}</label>
                                    <div style={{ position: 'relative' }}>
                                        <HiOutlineUser style={iconStyle} />
                                        <input
                                            type="text"
                                            value={studentName}
                                            onChange={(e) => setStudentName(e.target.value)}
                                            placeholder={t('modal.childPlaceholder')}
                                            style={inputStyle}
                                            onFocus={(e) => { e.currentTarget.style.borderColor = '#F59E0B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.15)'; }}
                                            onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.boxShadow = 'none'; }}
                                        />
                                    </div>
                                </div>

                                {/* Parent name */}
                                <div>
                                    <label style={labelStyle}>{t('modal.parentName')}</label>
                                    <div style={{ position: 'relative' }}>
                                        <HiOutlineUsers style={iconStyle} />
                                        <input
                                            type="text"
                                            value={parentName}
                                            onChange={(e) => setParentName(e.target.value)}
                                            placeholder={t('modal.parentPlaceholder')}
                                            style={inputStyle}
                                            onFocus={(e) => { e.currentTarget.style.borderColor = '#F59E0B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.15)'; }}
                                            onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.boxShadow = 'none'; }}
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label style={labelStyle}>{t('modal.phone')}</label>
                                    <div style={{ position: 'relative' }}>
                                        <HiOutlinePhone style={iconStyle} />
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+998"
                                            style={inputStyle}
                                            onFocus={(e) => { e.currentTarget.style.borderColor = '#F59E0B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.15)'; }}
                                            onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.boxShadow = 'none'; }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit */}
                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover={loading ? {} : { scale: 1.02 }}
                                whileTap={loading ? {} : { scale: 0.98 }}
                                style={{
                                    width: '100%', marginTop: 28, padding: '16px 24px',
                                    background: 'linear-gradient(90deg, #F59E0B, #D97706)',
                                    color: '#0F1F3A', fontFamily: '"Poppins", sans-serif',
                                    fontWeight: 700, fontSize: 16, borderRadius: 14,
                                    boxShadow: '0 8px 24px rgba(245,158,11,0.25)',
                                    border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                                    opacity: loading ? 0.7 : 1,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                                }}
                            >
                                {loading ? (
                                    <>
                                        <svg
                                            style={{ animation: 'spin 1s linear infinite', width: 22, height: 22 }}
                                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        >
                                            <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        <span>{t('modal.sending')}</span>
                                    </>
                                ) : (
                                    t('modal.submit')
                                )}
                            </motion.button>

                            <p style={{ textAlign: 'center', fontSize: 13, color: '#94A3B8', marginTop: 14 }}>
                                {t('modal.privacy')}
                            </p>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
