import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

type Lang = 'uz' | 'ru';

interface LangContextType {
    lang: Lang;
    toggleLang: () => void;
    t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
    // ── Navbar ──
    'nav.home': { uz: 'Bosh sahifa', ru: 'Главная' },
    'nav.features': { uz: 'Afzalliklar', ru: 'Преимущества' },
    'nav.gallery': { uz: 'Galereya', ru: 'Галерея' },
    'nav.courses': { uz: 'Fanlar', ru: 'Предметы' },
    'nav.contact': { uz: 'Aloqa', ru: 'Контакты' },
    'nav.cta': { uz: 'Yozilish', ru: 'Записаться' },

    // ── Hero ──
    'hero.badge': { uz: 'Maktabgacha tayyorlov markazi', ru: 'Центр дошкольной подготовки' },
    'hero.title1': { uz: 'Farzandingizning', ru: 'Светлое' },
    'hero.title2': { uz: 'Porloq', ru: 'Будущее' },
    'hero.title3': { uz: 'Kelajagi', ru: 'Вашего ребёнка' },
    'hero.subtitle': {
        uz: "Tajribali ustozlar, zamonaviy metodlar va individual yondashuv — farzandingizning maktabga muvaffaqiyatli qadam qo'yishiga kafolat beramiz.",
        ru: 'Опытные педагоги, современные методики и индивидуальный подход — гарантируем успешную подготовку вашего ребёнка к школе.',
    },
    'hero.cta': { uz: 'Yozilish', ru: 'Записаться' },
    'hero.courses': { uz: "Kurslarni ko'rish", ru: 'Смотреть курсы' },
    'hero.stat.students': { uz: "O'quvchilar", ru: 'Учеников' },
    'hero.stat.teachers': { uz: 'Tajribali ustozlar', ru: 'Опытных педагогов' },
    'hero.stat.readiness': { uz: "Maktabga tayyorgarlik", ru: 'Готовность к школе' },

    // ── Features ──
    'features.badge': { uz: "Nega aynan biz?", ru: 'Почему именно мы?' },
    'features.title': { uz: "Bizning afzalliklarimiz", ru: 'Наши преимущества' },
    'features.subtitle': {
        uz: "Har bir bolaning iqtidorini ro'yobga chiqarish uchun eng yaxshi sharoitlarni yaratamiz.",
        ru: 'Создаём лучшие условия для раскрытия таланта каждого ребёнка.',
    },
    'features.f1.title': { uz: 'Tajribali ustozlar', ru: 'Опытные педагоги' },
    'features.f1.desc': {
        uz: "Barcha ustozlarimiz oliy ma'lumotli va 5+ yillik tajribaga ega mutaxassislar.",
        ru: 'Все наши педагоги — специалисты с высшим образованием и опытом более 5 лет.',
    },
    'features.f2.title': { uz: 'Zamonaviy metodlar', ru: 'Современные методики' },
    'features.f2.desc': {
        uz: "Xalqaro standartlarga asoslangan o'quv dasturlari va interaktiv darslar.",
        ru: 'Учебные программы на базе международных стандартов и интерактивные занятия.',
    },
    'features.f3.title': { uz: 'Individual yondashuv', ru: 'Индивидуальный подход' },
    'features.f3.desc': {
        uz: "Har bir bola uchun alohida dastur va kichik guruhlarda ta'lim.",
        ru: 'Индивидуальная программа для каждого ребёнка и обучение в малых группах.',
    },
    'features.f4.title': { uz: 'Qulay muhit', ru: 'Комфортная среда' },
    'features.f4.desc': {
        uz: "Zamonaviy jihozlangan, xavfsiz va qulay ta'lim muhiti.",
        ru: 'Современно оборудованная, безопасная и комфортная учебная среда.',
    },

    // ── Gallery ──
    'gallery.badge': { uz: 'Galereya', ru: 'Галерея' },
    'gallery.title': { uz: 'Markazimiz hayotidan', ru: 'Из жизни нашего центра' },
    'gallery.subtitle': {
        uz: "Farzandlaringizning qiziqarli dars jarayonlari, ijodiy ishlar va yorqin lahzalarini kashf eting.",
        ru: 'Откройте для себя увлекательные занятия, творческие работы и яркие моменты ваших детей.',
    },

    // ── Courses ──
    'courses.badge': { uz: 'Fanlar', ru: 'Предметы' },
    'courses.title': { uz: "Bizning fanlarimiz", ru: 'Наши предметы' },
    'courses.subtitle': {
        uz: "Farzandingiz uchun eng kerakli bilim va ko'nikmalarni shakllantiruvchi fanlar.",
        ru: 'Предметы, формирующие необходимые знания и навыки для вашего ребёнка.',
    },
    'courses.c1.title': { uz: 'Rus tili', ru: 'Русский язык' },
    'courses.c1.subtitle': { uz: "Maktab o'quvchilari uchun", ru: 'Для школьников' },
    'courses.c1.desc': {
        uz: "Grammatika, leksika va og'zaki nutqni rivojlantirish. Bolalar rus tilida erkin muloqot qilishni o'rganadi.",
        ru: 'Развитие грамматики, лексики и устной речи. Дети научатся свободно общаться на русском языке.',
    },
    'courses.c2.title': { uz: 'Ingliz tili', ru: 'Английский язык' },
    'courses.c2.desc': {
        uz: "O'yinlar, qo'shiqlar va interaktiv mashg'ulotlar orqali ingliz tilini qiziqarli o'rganish.",
        ru: 'Увлекательное изучение английского через игры, песни и интерактивные занятия.',
    },
    'courses.c3.title': { uz: 'Logoped', ru: 'Логопед' },
    'courses.c3.desc': {
        uz: "Individual yondashuv bilan nutq nuqsonlarini bartaraf etish va to'g'ri talaffuzni shakllantirish.",
        ru: 'Индивидуальный подход к устранению речевых нарушений и формирование правильного произношения.',
    },
    'courses.c4.title': { uz: 'Matematika', ru: 'Математика' },
    'courses.c4.subtitle': { uz: "Maktab o'quvchilari uchun", ru: 'Для школьников' },
    'courses.c4.desc': {
        uz: "Mantiqiy fikrlash, hisoblash ko'nikmalari va muammolarni yechish qobiliyatini oshirish.",
        ru: 'Развитие логического мышления, навыков счёта и способности решать задачи.',
    },
    'courses.c5.title': { uz: 'Ochiq darslar', ru: 'Открытые уроки' },
    'courses.c5.desc': {
        uz: "Atrof-muhit, tabiat va kreativ fikrlash bo'yicha qiziqarli tajriba darslari.",
        ru: 'Увлекательные практические занятия по окружающему миру, природе и креативному мышлению.',
    },
    'courses.c6.title': { uz: 'Pochemuchka', ru: 'Почемучка' },
    'courses.c6.desc': {
        uz: 'Bolalarning "Nima uchun?" savollariga javob — kichkintoylar uchun qiziqarli bilim olami.',
        ru: 'Ответы на детские «Почему?» — увлекательный мир знаний для малышей.',
    },

    // ── Testimonials ──
    'testimonials.badge': { uz: 'Fikrlar', ru: 'Отзывы' },
    'testimonials.title': { uz: 'Ota-onalar nima deydi?', ru: 'Что говорят родители?' },
    'testimonials.subtitle': {
        uz: "Farzandlari bizning markazda ta'lim olayotgan ota-onalarning samimiy fikrlari.",
        ru: 'Искренние отзывы родителей, чьи дети обучаются в нашем центре.',
    },
    'testimonials.t1.name': { uz: 'Dildora Karimova', ru: 'Дильдора Каримова' },
    'testimonials.t1.role': { uz: "Ona, 6 yoshli Aziz'ning onasi", ru: 'Мама 6-летнего Азиза' },
    'testimonials.t1.text': {
        uz: "Farzandim Leader House'da atigi 3 oyda rus tilida erkin gaplasha boshladi! Ustozlarning sabr-toqati va individual yondashuviga juda minnatdormiz.",
        ru: 'Мой ребёнок всего за 3 месяца в Leader House начал свободно говорить на русском! Очень благодарны за терпение и индивидуальный подход педагогов.',
    },
    'testimonials.t2.name': { uz: 'Sardor Rahimov', ru: 'Сардор Рахимов' },
    'testimonials.t2.role': { uz: "Ota, 5 yoshli Madina'ning otasi", ru: 'Отец 5-летней Мадины' },
    'testimonials.t2.text': {
        uz: "Logoped xizmatidan juda mamnunmiz. Qizimning nutqi sezilarli darajada yaxshilandi. Professional va mehrli jamoa!",
        ru: 'Очень довольны услугами логопеда. Речь дочери заметно улучшилась. Профессиональная и заботливая команда!',
    },
    'testimonials.t3.name': { uz: 'Nilufar Toshmatova', ru: 'Нилуфар Тошматова' },
    'testimonials.t3.role': { uz: "Ona, 7 yoshli Jasur'ning onasi", ru: 'Мама 7-летнего Жасура' },
    'testimonials.t3.text': {
        uz: "Matematika va ingliz tili darslari ajoyib tashkil qilingan. O'g'lim har kuni markazga borishni kutib qoladi. Rahmat, Leader House!",
        ru: 'Занятия по математике и английскому прекрасно организованы. Сын каждый день с нетерпением ждёт похода в центр. Спасибо, Leader House!',
    },
    'testimonials.t4.name': { uz: "Ulug'bek Mirzayev", ru: 'Улугбек Мирзаев' },
    'testimonials.t4.role': { uz: "Ota, 6 yoshli Laylo'ning otasi", ru: 'Отец 6-летней Лайло' },
    'testimonials.t4.text': {
        uz: "Ochiq darslar va Pochemuchka bolalarimizning eng sevimli mashg'ulotlari bo'lib qoldi. Kreativ yondashuv uchun katta rahmat!",
        ru: 'Открытые уроки и Почемучка стали любимыми занятиями наших детей. Большое спасибо за креативный подход!',
    },

    // ── Footer ──
    'footer.desc': {
        uz: "Maktabgacha tayyorlov markazi — farzandingizning porloq kelajagi bugundan boshlanadi. Sifatli ta'lim va mehrli ustozlar.",
        ru: 'Центр дошкольной подготовки — светлое будущее вашего ребёнка начинается сегодня. Качественное образование и заботливые педагоги.',
    },
    'footer.contact': { uz: 'Aloqa', ru: 'Контакты' },
    'footer.social': { uz: 'Ijtimoiy tarmoqlar', ru: 'Соцсети' },
    'footer.copyright': { uz: 'Barcha huquqlar himoyalangan.', ru: 'Все права защищены.' },
    'footer.tagline': { uz: "Maktabgacha tayyorlov o'quv markazi", ru: 'Центр дошкольной подготовки' },

    // ── Registration Modal ──
    'modal.title': { uz: "Ro'yxatdan o'tish", ru: 'Регистрация' },
    'modal.subtitle': {
        uz: "Ma'lumotlaringizni qoldiring, biz aloqaga chiqamiz",
        ru: 'Оставьте ваши данные, мы свяжемся с вами',
    },
    'modal.childName': { uz: 'Bola ismi', ru: 'Имя ребёнка' },
    'modal.childPlaceholder': { uz: "To'liq ism-sharif", ru: 'Полное имя' },
    'modal.parentName': { uz: 'Ota-onaning ismi', ru: 'Имя родителя' },
    'modal.parentPlaceholder': { uz: "To'liq ism-sharif", ru: 'Полное имя' },
    'modal.phone': { uz: 'Telefon raqami', ru: 'Номер телефона' },
    'modal.submit': { uz: 'Yuborish', ru: 'Отправить' },
    'modal.sending': { uz: 'Yuborilmoqda...', ru: 'Отправка...' },
    'modal.privacy': { uz: "Ma'lumotlaringiz xavfsiz saqlanadi 🔒", ru: 'Ваши данные в безопасности 🔒' },
    'modal.success': { uz: "Arizangiz muvaffaqiyatli yuborildi! ✅", ru: 'Ваша заявка успешно отправлена! ✅' },
    'modal.error': { uz: "Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.", ru: 'Произошла ошибка. Пожалуйста, попробуйте снова.' },
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>(() => {
        const saved = localStorage.getItem('leader-house-lang');
        return (saved === 'ru' ? 'ru' : 'uz') as Lang;
    });

    const toggleLang = useCallback(() => {
        setLang((prev) => {
            const next = prev === 'uz' ? 'ru' : 'uz';
            localStorage.setItem('leader-house-lang', next);
            return next;
        });
    }, []);

    const t = useCallback(
        (key: string): string => {
            return translations[key]?.[lang] ?? key;
        },
        [lang]
    );

    return (
        <LangContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LangContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
