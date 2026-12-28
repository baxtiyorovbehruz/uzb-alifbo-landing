export const articles = [
  {
    slug: 'lotindan-kirillga',
    title: 'Lotin yozuvidan kirill yozuviga qanday o‘tkaziladi?',
    description: 'O‘zbekcha matnni lotindan kirillga o‘tkazish tartibi va harflar bo‘yicha amaliy misollar.',
    category: 'Amaliy qo‘llanma', time: '3 daqiqa',
    sections: [
      ['Matnni tayyorlash', 'Avval matndagi o‘ va g‘ belgilarini tekshiring. Turli klaviaturalarda apostrof shakli farq qilishi mumkin. So‘zlar to‘liq yozilgan bo‘lsa, natijani tekshirish ham osonlashadi.', 'Masalan, “O‘zbekiston” so‘zi kirillda “Ўзбекистон” shaklida yoziladi.'],
      ['Bot orqali o‘tkazish', 'Telegram’da botni oching va matningizni yuboring. Javob ostidagi Kirillcha tugmasini tanlang. Natijani nusxalab, kerakli joyga qo‘ying.', '“Salom, do‘stlar!” matnini yuborsangiz, “Салом, дўстлар!” natijasini kutishingiz mumkin.'],
      ['Natijani tekshirish', 'Ismlar, qisqartmalar va chet tilidagi so‘zlarni alohida ko‘rib chiqing. Harf o‘girish tarjima qilishdan farq qiladi, shuning uchun matnning ma’nosi saqlanishi kerak.', 'Sarlavhani nashr qilishdan oldin joy nomlarini asl yozuv bilan solishtiring.']
    ]
  },
  {
    slug: 'kirilldan-lotinga',
    title: 'Kirill yozuvidan lotin yozuviga o‘tkazish qo‘llanmasi',
    description: 'Kirill matnini lotinga o‘girishda э, е, ё va бошқа harflarni tekshirish bo‘yicha tavsiyalar.',
    category: 'Amaliy qo‘llanma', time: '3 daqiqa',
    sections: [
      ['Asosiy harflar', 'O‘zbek kirillidagi ў va ғ lotinda o‘ va g‘ bilan ifodalanadi. Ш va ч esa sh hamda ch shaklida yoziladi.', '“Ўқувчи” — “o‘quvchi”, “Ғалаба” — “G‘alaba”.'],
      ['Telegram’da o‘girish', 'Botga kirill yozuvidagi matnni yuboring va javob ostida Standart Lotin tugmasini tanlang. Uzun matnni avval bir paragraf bilan sinab ko‘rish qulay.', '“Бугун ҳаво совуқ” jumlasi “Bugun havo sovuq” ko‘rinishiga keladi.'],
      ['Kontekstga e’tibor bering', 'Е harfining yozilishi so‘zdagi o‘rniga bog‘liq. Natijani lug‘at va matn mazmuni bilan tekshiring.', '“Ер” so‘zida ye, “кел” so‘zida esa e yoziladi.']
    ]
  },
  {
    slug: 'lotin-va-kirill-farqlari',
    title: 'O‘zbek alifbolari: lotin va kirill o‘rtasidagi farqlar',
    description: 'Ikki yozuvdagi mos harflar, qo‘sh harflar va apostrofning vazifasini misollar bilan tushuning.',
    category: 'Alifbo asoslari', time: '4 daqiqa',
    sections: [
      ['Bir til, ikki yozuv', 'O‘zbekcha matn lotin va kirill yozuvlarida uchraydi. Yozuv o‘zgarganda so‘zning ma’nosi o‘zgarmaydi.', '“Kitob” va “Китоб” bir so‘zning ikki yozuvdagi shaklidir.'],
      ['Qo‘sh harflar', 'Lotindagi sh va ch kirillda bittadan harf bilan yoziladi. O‘ va g‘ uchun esa alohida kirill harflari bor.', '“Shahar” — “Шаҳар”, “choy” — “чой”.'],
      ['Matnni moslashtirish', 'Eski hujjatni lotinda tayyorlayotganda ism va sanalarni ham tekshiring. O‘girishdan keyin satrlar va tinish belgilarini ko‘zdan kechiring.', '“Ўзбекистон тарихи” sarlavhasi “O‘zbekiston tarixi” bo‘ladi.']
    ]
  },
  {
    slug: 'yangi-ozbek-alifbosi',
    title: 'Yangi o‘zbek alifbosi haqida nimalarni bilish kerak?',
    description: 'Takomillashtirilgan lotin yozuvidagi Ö, Ğ, Ş va Ç belgilarini amaliy misollar bilan ko‘rib chiqing.',
    category: 'Alifbo asoslari', time: '3 daqiqa',
    sections: [
      ['Taklif etilgan belgilar', 'Botdagi yangi alifbo yo‘nalishi o‘, g‘, sh va ch uchun Ö, Ğ, Ş va Ç belgilaridan foydalanadi. Bu ko‘rinishni amaldagi imlo talablari bilan adashtirmang.', '“O‘zbek”, “tog‘”, “shahar”, “choy” so‘zlari “Özbek”, “toğ”, “şahar”, “çoy” bo‘ladi.'],
      ['Tutuq belgisi saqlanadigan holatlar', 'Ba’zi so‘zlarda s va h alohida tovushlarni bildiradi. Bunday joyda tutuq belgisi muhim.', '“Is’hoq” so‘zidagi s va h ni bitta ş bilan almashtirmang.'],
      ['Qayerda ishlatish mumkin?', 'Bu yozuvni tajriba yoki taqqoslash uchun ishlatish mumkin. Rasmiy matnda tashkilot talab qilgan imloga amal qiling.', 'Maqola uchun avval standart lotin matnini saqlab qo‘ying, so‘ng yangi ko‘rinishni alohida tekshiring.']
    ]
  },
  {
    slug: 'telegramda-matn-otkazish',
    title: 'Telegram orqali matnni qanday tez o‘tkazish mumkin?',
    description: 'Telegram’da matn yuborish, kerakli yozuvni tanlash va natijani nusxalash bosqichlari.',
    category: 'Telegram', time: '2 daqiqa',
    sections: [
      ['Matnni yuboring', 'Telegram’da @uzb_alifbo_bot suhbatini oching. Matnni yozing yoki boshqa joydan nusxalab yuboring.', 'Masalan, “Ertaga uchrashamiz” jumlasidan boshlang.'],
      ['Yo‘nalishni tanlang', 'Matningiz qaysi yozuvda ekanini va qaysi yozuv kerakligini aniqlang. Javob ostidagi mos tugmani tanlang.', 'Lotin matnidan kirill kerak bo‘lsa, natijada “Эртага учрашамиз” yozuvini tekshiring.'],
      ['Natijani ishlating', 'Javobni nusxalab, xabar yoki hujjatga joylang. Uzun matnda sarlavha va paragraflarni qayta tekshiring.', 'Guruhga yuborishdan oldin ism va joy nomlarini ko‘rib chiqing.']
    ]
  },
  {
    slug: 'botdan-foydalanish',
    title: 'Uzb Alifbo Bot’dan foydalanish bo‘yicha qo‘llanma',
    description: 'Uzb Alifbo Bot’da lotin, kirill va yangi alifbo yo‘nalishlarini tanlash bo‘yicha qisqa yo‘riqnoma.',
    category: 'Telegram', time: '4 daqiqa',
    sections: [
      ['Suhbatni boshlash', 'Telegram orqali @uzb_alifbo_bot manziliga o‘ting va suhbatni boshlang. Matnni oddiy xabar sifatida yuborishingiz mumkin.', '“Assalomu alaykum” kabi qisqa jumla bilan boshlash qulay.'],
      ['Kerakli yozuvni tanlash', 'Lotindan kirillga, kirilldan lotinga yoki yangi alifboga o‘girish imkoniyatlari mavjud. Natijani qayerda ishlatishingizga qarab yo‘nalishni tanlang.', '“Salom” kirillda “Салом”, “O‘zbek” yangi alifboda “Özbek” bo‘ladi.'],
      ['Natijani tekshirish', 'Javobni nusxalashdan oldin matndagi ismlar, raqamlar va havolalarni tekshiring. Asl matnni saqlab qo‘yish keyingi tahrirda yordam beradi.', 'Bir necha paragrafli matnni qismlarga bo‘lib tekshirish osonroq.']
    ]
  }
];
