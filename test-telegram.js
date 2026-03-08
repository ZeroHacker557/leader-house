import fetch from 'node-fetch';

const BOT_TOKEN = '8626862217:AAEsfCFPLykFJJxkhhckuROmQ37_eYxJ-Cc';
const ADMIN_CHAT_IDS = ['1474755168', '7203124812'];

async function testTelegram() {
    console.log('Testing Telegram Bot Delivery...');

    const message = `🛠 <b>Test xabari</b>\n\nBu xabar tizim to'g'ri ishlashini tekshirish uchun yuborildi.\nIkkala adminga ham borgan bo'lishi kerak.`;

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
                throw new Error(`Chat ID: ${chatId} - ${data.description}`);
            }
            return { chatId, success: true };
        })
    );

    results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            console.log(`✅ Success for Chat ID ${ADMIN_CHAT_IDS[index]}`);
        } else {
            console.log(`❌ Failed for Chat ID ${ADMIN_CHAT_IDS[index]}:`, result.reason.message);
        }
    });
}

testTelegram();
