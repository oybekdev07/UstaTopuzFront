import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "uz",
    debug: true,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      uz: {
        translation: {
          hero: {
            title: "Karyerangizni biz bilan boshlang",
            desc: "Karyerangizni rivojlantirish uchun eng yaxshi imkoniyat shu yerda. Biz yillar davomida sizga a'lo darajadagi kadrlarni yollashda yordam beradi.",
            button1: "Ro'yxatdan o'tish",
            button2: "Kirish",
          },
          header: {
            region: "Hudud",
            selectRegion: "Viloyatingizni tanlang!",
            select: "Tanlash",
            postAd: "E'lon joylash",
            profile: "Profil",
          },
          regions: {
            andijan: "Andijon viloyati",
            bukhara: "Buxoro viloyati",
            fergana: "Farg'ona viloyati",
            jizzakh: "Jizzax viloyati",
            namangan: "Namangan viloyati",
            navoiy: "Navoiy viloyati",
            kashkadarya: "Qashqadaryo viloyati",
            samarkand: "Samarqand viloyati",
            sirdarya: "Sirdaryo viloyati",
            surxondarya: "Surxondaryo viloyati",
            tashkentRegion: "Toshkent viloyati",
            khorezm: "Xorazm viloyati",
            karakalpakstan: "Qoraqalpoqiston Res",
          },
          home: {
            searchPlaceholder: "O'zingizga kerakli ustani qidiring",
            search: "Qidirish",
            yearsExperience: "yillik tajriba",
            servicePrice: "Xizmat narxi",
            currency: "so'm",
            order: "Buyurtma Berish",
            categoriesTitle: "Bizning kategoriyalarimiz",
            topMasters: "To'pdagi ustalar",
            notFound: "Hech narsa topilmadi...",
          },
          categories: {
            construction: "Qurilish va ta'mirlash",
            electricPlumbing: "Elekterik va santexnika",
            coolingHeating: "Sovutish va isitish texnikasi",
            camera: "Kamera",
            furniture: "Mebel va interyer",
            autoServices: "Avto xizmatlar",
            gardenServices: "Bog' xizmatlari",
            techGadgets: "Texnika va gadjetlar",
          },
          footer: {
            language: "Til",
            aboutUs: "Biz haqimizda",
            forAdvertisers: "E'lon beruvchilarga bag'ishlangan",
            contactAdmin: "Ustatop.uz adminiga yozish",
            support: "Qo'llab-quvvatlash",
            personalAccount: "Shaxsiy hisob",
            postAd: "E'lon joylashtirish",
            adRules: "E'lon joylashtirish qoidalari",
            forPartnership: "Hamkorlik uchun",
            home: "Home",
            category: "Kategoriya",
            postAdMobile: "E'lon joylash",
            profile: "Profil",
          },
          about: {
            title: "Biz haqimizda",
            desc1:
              "<strong>Ustatop.uz</strong> – ishonchli ustalar va mijozlarni bog‘laydigan zamonaviy platforma. Bizning vazifamiz — ustalarni topishni, xizmatlarga buyurtma berishni va sifatli natija olishni oson va qulay qilish.",
            list1: "✅ Tekshirilgan ustalar – faqat ishonchli mutaxassislar",
            list2: "✅ Reyting va sharhlar – eng yaxshisini tanlash imkoniyati",
            list3: "✅ Tezkor buyurtma – vaqtingizni tejash uchun",
            list4:
              "✅ Qulay interfeys – telefon va kompyuterdan birdek ishlaydi",
            desc2:
              "<strong>Bizning maqsadimiz</strong> – mijoz va usta o‘rtasida adolatli, shaffof va ishonchli tizim yaratish. <strong>Ustatop.uz</strong> – sizni ustalar bilan bog‘laydigan eng qulay va xavfsiz onlayn platforma!",
          },
          advertisers: {
            title: "Eʼlon beruvchilar uchun",
            desc1:
              "Hurmatli e’lon beruvchilar! Bizning platformamiz sizga <strong>xizmatlaringizni ko‘proq mijozlarga yetkazish</strong>, <strong>ish hajmingizni oshirish</strong> va <strong>barqaror daromadga ega bo‘lish</strong> imkoniyatini beradi.",
            list1:
              "🔑 Shaxsiy kabinet – e’lonlaringizni boshqarish va tahrirlash",
            list2:
              "⭐ Reyting tizimi – sifatli xizmat ko‘rsatsangiz, mijozlar sizni tanlaydi",
            list3:
              "📊 Statistika – e’lonlaringiz qanchalik ko‘rilayotganini kuzatish",
            list4: "💬 Tezkor aloqa – mijozlar bilan bevosita bog‘lanish",
            desc2:
              "<strong>Ustatop.uz</strong> yordamida xizmatlaringizni reklama qiling va yangi mijozlarga ega bo‘ling!",
          },
          support: {
            title: "Ustatop.uz’ni qo‘llab-quvvatlang",
            desc1:
              "Ustatop.uz — bu ustalar va mijozlarni bog‘lovchi bepul platforma. Bizning maqsadimiz xizmatlar bozorini soddalashtirish va ishonchli ustalarni topishni yanada oson qilish. Agar siz bizning ishimizdan mamnun bo‘lsangiz, saytni rivojlantirishga o‘z hissangizni qo‘shishingiz mumkin.",
            howTitle: "💵 Qanday qo‘llab-quvvatlash mumkin?",
            how1: "📲 Payme, Click yoki boshqa to‘lov tizimlari orqali",
            how2: "💳 Bank kartasi orqali o‘tkazma",
            how3: "🤝 Homiylik va reklama takliflari",
            paymentTitle: "🔗 To‘lov Turlari",
            payme: "💸 Payme orqali qo‘llab-quvvatlash | 9860 2466 0212 3183",
            visa: "💳 Visa orqali qo‘llab-quvvatlash | 4231 2000 1086 4410",
            footer:
              "Sizning qo‘llab-quvvatlashingiz platformamizni rivojlantirishga, yangi imkoniyatlar qo‘shishga va ustalar hamda mijozlar uchun yanada qulaylik yaratishga yordam beradi. Rahmat! 🙏",
          },
          rules: {
            title: "Eʼlon joylashtirish qoidalari",
            intro:
              "Foydalanuvchilarning ishonchini saqlash va sifatli bozor yaratish uchun quyidagi qoidalarga amal qilishingizni so‘raymiz:",
            rule1:
              "To‘g‘ri va aniq maʼlumot bering – noto‘g‘ri eʼlonlar rad etiladi.",
            rule2:
              "Faqat o‘zingiz bajaradigan yoki vakolatli xizmatlarni joylashtiring.",
            rule3:
              "Mijozlar va foydalanuvchilarga nisbatan hurmat bilan muomala qiling.",
            rule4: "Noqonuniy yoki odobga zid xizmatlarni eʼlon qilmang.",
            rule5:
              "Faqat aniq va real rasmlar qo‘shing – yolg‘on rasmlar olib tashlanadi.",
            note: "🚀 Eslatma: Qoidalarga rioya qilmagan e’lonlar ogohlantirilmasdan olib tashlanishi mumkin.",
          },
          partnership: {
            title: "🤝 Hamkorlik uchun",
            desc1:
              "— ustalar va mijozlarni bog‘lovchi innovatsion platforma. Biz doimiy ravishda xizmatlar sifatini oshirish va foydalanuvchilarimizga qulaylik yaratish ustida ishlaymiz.",
            intro: "Agar siz:",
            point1: "Ustalar xizmatini kengaytirishni istasangiz",
            point2:
              "Marketing va reklama bo‘yicha hamkorlik qilmoqchi bo‘lsangiz",
            point3: "Texnologik yechimlar taklif qilmoqchi bo‘lsangiz",
            point4:
              "Investitsiya yoki strategik sheriklik qilish niyatida bo‘lsangiz",
            desc2:
              "Biz siz bilan hamkorlik qilishdan mamnunmiz! Bizga Telegram orqali yoki elektron pochta orqali yozing — birgalikda foydali hamkorlikni boshlaymiz.",
            contactBtn: "Biz bilan bog‘lanish",
          },
          errors: {
            idNotFound: "ID topilmadi",
            notFound: "Usta profili topilmadi",
            fetchFailed: "Ma'lumotlarni yuklashda xatolik",
          },
          general: {
            yearsOfExperience: "yil tajriba",
            ageUnit: "yosh",
            filesUnit: "ta",
            noData: "Ma'lumot yo'q",
          },
          buttons: {
            call: "Qo'ng'iroq qilish",
          },
          sections: {
            generalInfo: "Umumiy ma'lumotlar",
            pricing: "Xizmat narxlari",
            about: "Usta haqida",
            contact: "Ustaga bog'lanish",
          },
          labels: {
            age: "Yosh",
            category: "Kategoriya",
            address: "Manzil",
            contactTime: "Murojaat qilish vaqti",
            salary: "Ish haqi",
            files: "Fayllar soni",
            postDate: "E'lon joylangan sana",
          },
        },
      },
      ru: {
        translation: {
          hero: {
            title: "Начни свою карьеру с нами",
            desc: "Лучшая возможность для развития карьеры — здесь. Мы помогаем вам набирать отличный персонал уже много лет.",
            button1: "Регистрация",
            button2: "Войти",
          },
          header: {
            region: "Регион",
            selectRegion: "Выберите свой регион!",
            select: "Выбрать",
            postAd: "Разместить объявление",
            profile: "Профиль",
          },
          regions: {
            andijan: "Андижанская область",
            bukhara: "Бухарская область",
            fergana: "Ферганская область",
            jizzakh: "Джизакская область",
            namangan: "Наманганская область",
            navoiy: "Навоийская область",
            kashkadarya: "Кашкадарьинская область",
            samarkand: "Самаркандская область",
            sirdarya: "Сырдарьинская область",
            surxondarya: "Сурхандарьинская область",
            tashkentRegion: "Ташкентская область",
            khorezm: "Хорезмская область",
            karakalpakstan: "Республика Каракалпакстан",
          },
          home: {
            searchPlaceholder: "Найдите нужного мастера",
            search: "Поиск",
            yearsExperience: "лет опыта",
            servicePrice: "Стоимость услуги",
            currency: "сум",
            order: "Заказать",
            categoriesTitle: "Наши категории",
            topMasters: "Лучшие мастера",
            notFound: "Ничего не найдено...",
          },
          categories: {
            construction: "Строительство и ремонт",
            electricPlumbing: "Электрика и сантехника",
            coolingHeating: "Охлаждение и отопление",
            camera: "Камеры",
            furniture: "Мебель и интерьер",
            autoServices: "Автоуслуги",
            gardenServices: "Садовые услуги",
            techGadgets: "Техника и гаджеты",
          },
          footer: {
            language: "Язык",
            aboutUs: "О нас",
            forAdvertisers: "Для рекламодателей",
            contactAdmin: "Написать администратору Ustatop.uz",
            support: "Поддержка",
            personalAccount: "Личный кабинет",
            postAd: "Разместить объявление",
            adRules: "Правила размещения объявлений",
            forPartnership: "Для партнерства",
            home: "Главная",
            category: "Категория",
            postAdMobile: "Разместить объявление",
            profile: "Профиль",
          },
          about: {
            title: "O нас",
            desc1:
              "<strong>Ustatop.uz</strong> – современная платформа, связывающая надежных мастеров и клиентов. Наша миссия — упростить поиск мастеров, заказ услуг и получение качественного результата.",
            list1: "✅ Проверенные мастера – только надежные специалисты",
            list2: "✅ Рейтинги и отзывы – возможность выбрать лучших",
            list3: "✅ Быстрый заказ – экономия вашего времени",
            list4:
              "✅ Удобный интерфейс – работает одинаково хорошо на телефоне и компьютере",
            desc2:
              "<strong>Наша цель</strong> – создать справедливую, прозрачную и надежную систему между клиентом и мастером. <strong>Ustatop.uz</strong> – самая удобная и безопасная онлайн-платформа для связи с мастерами!",
          },
          advertisers: {
            title: "Для рекламодателей",
            desc1:
              "Уважаемые рекламодатели! Наша платформа помогает вам <strong>донести свои услуги до большего числа клиентов</strong>, <strong>увеличить объем работы</strong> и <strong>получать стабильный доход</strong>.",
            list1:
              "🔑 Личный кабинет – управление и редактирование ваших объявлений",
            list2:
              "⭐ Система рейтинга – если вы качественно работаете, клиенты выбирают вас",
            list3:
              "📊 Статистика – отслеживайте, как часто просматриваются ваши объявления",
            list4: "💬 Быстрая связь – прямое общение с клиентами",
            desc2:
              "Рекламируйте свои услуги с <strong>Ustatop.uz</strong> и получайте новых клиентов!",
          },
          support: {
            title: "Поддержите Ustatop.uz",
            desc1:
              "Ustatop.uz — бесплатная платформа, объединяющая мастеров и клиентов. Наша цель — упростить рынок услуг и облегчить поиск надёжных мастеров. Если вы довольны нашей работой, вы можете внести свой вклад в развитие сайта.",
            howTitle: "💵 Как можно поддержать?",
            how1: "📲 Через Payme, Click или другие платежные системы",
            how2: "💳 Переводом на банковскую карту",
            how3: "🤝 Спонсорство и рекламные предложения",
            paymentTitle: "🔗 Способы оплаты",
            payme: "💸 Поддержка через Payme | 9860 2466 0212 3183",
            visa: "💳 Поддержка через Visa | 4231 2000 1086 4410",
            footer:
              "Ваша поддержка помогает нам развивать платформу, добавлять новые возможности и создавать больше удобств для мастеров и клиентов. Спасибо! 🙏",
          },
          rules: {
            title: "Правила размещения объявлений",
            intro:
              "Чтобы сохранить доверие пользователей и создать качественный рынок, просим соблюдать следующие правила:",
            rule1:
              "Указывайте точную и правдивую информацию – неверные объявления будут отклонены.",
            rule2:
              "Размещайте только те услуги, которые выполняете лично или на которые имеете право.",
            rule3: "Относитесь к клиентам и пользователям с уважением.",
            rule4: "Не размещайте незаконные или аморальные услуги.",
            rule5:
              "Добавляйте только реальные и качественные фото – ложные изображения будут удалены.",
            note: "🚀 Напоминание: Объявления, не соответствующие правилам, могут быть удалены без предупреждения.",
          },
          partnership: {
            title: "🤝 Для сотрудничества",
            desc1:
              "— это инновационная платформа, соединяющая мастеров и клиентов. Мы постоянно работаем над повышением качества услуг и удобством для пользователей.",
            intro: "Если вы:",
            point1: "Хотите расширить услуги мастеров",
            point2: "Желаете сотрудничать в сфере маркетинга и рекламы",
            point3: "Хотите предложить технологические решения",
            point4:
              "Имеете намерение инвестировать или стать стратегическим партнёром",
            desc2:
              "Мы будем рады сотрудничеству с вами! Напишите нам в Telegram или по электронной почте — вместе мы создадим выгодное партнёрство.",
            contactBtn: "Связаться с нами",
          },
          errors: {
            idNotFound: "ID не найден",
            notFound: "Профиль мастера не найден",
            fetchFailed: "Ошибка при загрузке данных",
          },
          general: {
            yearsOfExperience: "лет опыта",
            ageUnit: "лет",
            filesUnit: "шт",
            noData: "Нет данных",
          },
          buttons: {
            call: "Позвонить",
          },
          sections: {
            generalInfo: "Общая информация",
            pricing: "Цены на услуги",
            about: "О мастере",
            contact: "Связаться с мастером",
          },
          labels: {
            age: "Возраст",
            category: "Категория",
            address: "Адрес",
            contactTime: "Время для связи",
            salary: "Зарплата",
            files: "Количество файлов",
            postDate: "Дата публикации",
          },
        },
      },
      en: {
        translation: {
          hero: {
            title: "Start your career with us",
            desc: "The best opportunity to develop your career is here. We have been helping you recruit excellent personnel for years.",
            button1: "Sign Up",
            button2: "Login",
          },
          header: {
            region: "Region",
            selectRegion: "Select your region!",
            select: "Select",
            postAd: "Post Ad",
            profile: "Profile",
          },
          regions: {
            andijan: "Andijan Region",
            bukhara: "Bukhara Region",
            fergana: "Fergana Region",
            jizzakh: "Jizzakh Region",
            namangan: "Namangan Region",
            navoiy: "Navoiy Region",
            kashkadarya: "Kashkadarya Region",
            samarkand: "Samarkand Region",
            sirdarya: "Sirdarya Region",
            surxondarya: "Surxondarya Region",
            tashkentRegion: "Tashkent Region",
            khorezm: "Khorezm Region",
            karakalpakstan: "Karakalpakstan Republic",
          },
          home: {
            searchPlaceholder: "Search for the master you need",
            search: "Search",
            yearsExperience: "years of experience",
            servicePrice: "Service price",
            currency: "sum",
            order: "Order",
            categoriesTitle: "Our categories",
            topMasters: "Top masters",
            notFound: "Nothing found...",
          },
          categories: {
            construction: "Construction and repair",
            electricPlumbing: "Electrical and plumbing",
            coolingHeating: "Cooling and heating",
            camera: "Cameras",
            furniture: "Furniture and interior",
            autoServices: "Auto services",
            gardenServices: "Garden services",
            techGadgets: "Technology and gadgets",
          },
          footer: {
            language: "Language",
            aboutUs: "About Us",
            forAdvertisers: "For Advertisers",
            contactAdmin: "Contact Ustatop.uz Admin",
            support: "Support",
            personalAccount: "Personal Account",
            postAd: "Post Ad",
            adRules: "Ad Placement Rules",
            forPartnership: "For Partnership",
            home: "Home",
            category: "Category",
            postAdMobile: "Post Ad",
            profile: "Profile",
          },
          about: {
            title: "About Us",
            desc1:
              "<strong>Ustatop.uz</strong> – a modern platform connecting reliable masters and clients. Our mission is to make it easy and convenient to find masters, order services, and get quality results.",
            list1: "✅ Verified masters – only trusted specialists",
            list2: "✅ Ratings and reviews – ability to choose the best",
            list3: "✅ Quick order – save your time",
            list4:
              "✅ User-friendly interface – works equally well on phone and computer",
            desc2:
              "<strong>Our goal</strong> – to create a fair, transparent, and reliable system between client and master. <strong>Ustatop.uz</strong> – the most convenient and secure online platform connecting you with masters!",
          },
          advertisers: {
            title: "For advertisers",
            desc1:
              "Dear advertisers! Our platform allows you to <strong>reach more customers with your services</strong>, <strong>increase your workload</strong>, and <strong>gain stable income</strong>.",
            list1: "🔑 Personal account – manage and edit your ads",
            list2:
              "⭐ Rating system – if you provide quality service, customers will choose you",
            list3: "📊 Statistics – track how often your ads are being viewed",
            list4: "💬 Quick communication – connect directly with customers",
            desc2:
              "Promote your services with <strong>Ustatop.uz</strong> and gain new customers!",
          },
          support: {
            title: "Support Ustatop.uz",
            desc1:
              "Ustatop.uz is a free platform connecting masters and clients. Our goal is to simplify the services market and make it easier to find reliable masters. If you are satisfied with our work, you can contribute to the development of the site.",
            howTitle: "💵 How can you support?",
            how1: "📲 Via Payme, Click or other payment systems",
            how2: "💳 Bank card transfer",
            how3: "🤝 Sponsorship and advertising offers",
            paymentTitle: "🔗 Payment Methods",
            payme: "💸 Support via Payme | 9860 2466 0212 3183",
            visa: "💳 Support via Visa | 4231 2000 1086 4410",
            footer:
              "Your support helps us develop the platform, add new features, and create more convenience for both masters and clients. Thank you! 🙏",
          },
          rules: {
            title: "Ad Posting Rules",
            intro:
              "To maintain user trust and build a reliable marketplace, please follow these rules:",
            rule1:
              "Provide accurate and truthful information – misleading ads will be rejected.",
            rule2:
              "Post only services you personally provide or are authorized to offer.",
            rule3: "Treat clients and users with respect.",
            rule4: "Do not post illegal or inappropriate services.",
            rule5:
              "Upload only clear and real images – fake photos will be removed.",
            note: "🚀 Note: Ads that violate the rules may be removed without warning.",
          },
          partnership: {
            title: "🤝 For Partnership",
            desc1:
              "— is an innovative platform connecting masters and clients. We continuously work on improving service quality and user convenience.",
            intro: "If you:",
            point1: "Want to expand master services",
            point2: "Wish to collaborate in marketing and advertising",
            point3: "Want to propose technological solutions",
            point4: "Intend to invest or form a strategic partnership",
            desc2:
              "We would be happy to cooperate with you! Contact us via Telegram or email — together we will build a beneficial partnership.",
            contactBtn: "Contact us",
          },
          errors: {
            idNotFound: "ID not found",
            notFound: "Master profile not found",
            fetchFailed: "Error loading data",
          },
          general: {
            yearsOfExperience: "years of experience",
            ageUnit: "years",
            filesUnit: "files",
            noData: "No data",
          },
          buttons: {
            call: "Call",
          },
          sections: {
            generalInfo: "General Information",
            pricing: "Service Prices",
            about: "About the Master",
            contact: "Contact the Master",
          },
          labels: {
            age: "Age",
            category: "Category",
            address: "Address",
            contactTime: "Available Time",
            salary: "Salary",
            files: "Number of files",
            postDate: "Posted on",
          },
        },
      },
    },
  });

export default i18n;
