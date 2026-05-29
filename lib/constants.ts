export const STUDIO_PLACEHOLDERS = {
  name: '{studio.name}',
  city: '{studio.city}',
  address: '{studio.address}',
  phone: '{studio.phone}',
  whatsapp: '{studio.whatsapp}',
  telegram: '{studio.telegram}',
  workHours: '{studio.workHours}'
};

export const CLIENT_DATA = {
  SITE_TITLE: `${STUDIO_PLACEHOLDERS.name} | Детейлинг в г. ${STUDIO_PLACEHOLDERS.city}`,
  SITE_DESCRIPTION: `Профессиональный детейлинг и обслуживание автомобилей в г. ${STUDIO_PLACEHOLDERS.city}.`,
  KEYWORDS: `детейлинг, ${STUDIO_PLACEHOLDERS.city}, реставрация автомобиля, химчистка, полировка, защита кузова, пленка`,
  AUTHOR: STUDIO_PLACEHOLDERS.name,
  DOMAIN: 'https://example.com',
  EMAIL: '[CLIENT_DATA: EMAIL]',
  PHONE: STUDIO_PLACEHOLDERS.phone,
  WHATSAPP: STUDIO_PLACEHOLDERS.whatsapp,
  TELEGRAM: STUDIO_PLACEHOLDERS.telegram,
  SERVICE_ADDRESS: STUDIO_PLACEHOLDERS.address,
  WORK_HOURS: STUDIO_PLACEHOLDERS.workHours,
  LEGAL_ADDRESS: '[CLIENT_DATA: LEGAL_ADDRESS]',
  COMPANY_NAME: '[CLIENT_DATA: COMPANY_NAME]',
  INN: '[CLIENT_DATA: INN]',
  OGRN: '[CLIENT_DATA: OGRN]',
  OGRN_LABEL: '[CLIENT_DATA: OGRN_LABEL]',
};

export const SITE_DATA = {
  services: [
    { name: 'Комплексная мойка', price: 'от 1 500 ₽', desc: 'Бережная трехфазная мойка кузова и уборка салона.', img: '/images/s1.jpg' },
    { name: 'Химчистка салона', price: 'от 4 000 ₽', desc: 'Глубокая очистка интерьера с разбором или без.', img: '/images/s3.jpg' },
    { name: 'Восстановительная полировка', price: 'от 8 000 ₽', desc: 'Устранение царапин, голограмм и придание зеркального блеска.', img: '/images/s2.jpg' },
    { name: 'Керамическое покрытие', price: 'от 15 000 ₽', desc: 'Нанесение защитного слоя для стойкости к царапинам и гидрофоба.', img: '/images/s4.jpg' },
    { name: 'Антигравийная плёнка (PPF)', price: 'от 20 000 ₽', desc: 'Защита кузова полиуретановой плёнкой от сколов и пескоструя.', img: '/images/s5.jpg' },
    { name: 'Тонировка стекол', price: 'от 3 500 ₽', desc: 'Тонирование премиальной солнцезащитной плёнкой.', img: '/images/s6.jpg' },
    { name: 'Удаление вмятин (PDR)', price: 'от 1 000 ₽', desc: 'Ремонт вмятин без покраски с сохранением заводского ЛКП.', img: '/images/s7.jpg' },
    { name: 'Восстановление фар', price: 'от 2 000 ₽', desc: 'Шлифовка, полировка и оклейка фар защитной плёнкой.', img: '/images/s8.jpg' },
    { name: 'Шумоизоляция', price: 'от 10 000 ₽', desc: 'Комплексная или частичная шумоизоляция салона премиальными материалами.', img: '/images/s9.jpg' },
  ],
  process: [
    { title: 'Осмотр и расчет стоимости', desc: 'Встречаем вас, осматриваем авто, подбираем оптимальные решения.' },
    { title: 'Подготовка автомобиля', desc: 'Тщательная мойка, очистка кузова от битума и металлических вкраплений.' },
    { title: 'Основной этап работ', desc: 'Выполнение заявленных услуг: полировка, нанесение керамики, оклейка пленкой и т.д.' },
    { title: 'Контроль качества и выдача', desc: 'Финальная проверка мастером и передача идеального автомобиля владельцу.' }
  ],
  reviews: [
    { text: 'Отличная работа! Машина выглядит как новая. Буду рекомендовать всем.', rating: 5 },
    { text: 'Очень довольна результатом. Детейлинг сделали быстро и аккуратно, всё в срок.', rating: 5 },
    { text: 'Цены адекватные, качество на высоте. Обращаюсь уже второй раз.', rating: 5 },
    { text: 'Полировка вышла идеально — машина блестит как новая. Спасибо мастерам.', rating: 5 },
    { text: 'Химчистка салона на отлично. Убрали пятна, которые казалось уже не вывести.', rating: 5 },
  ],
  gallery: [
    { src: '/images/car1.jpg', alt: 'Детейлинг автомобиля' },
    { src: '/images/car2.jpg', alt: 'Полировка кузова' },
    { src: '/images/car3.jpg', alt: 'Химчистка салона' },
    { src: '/images/car4.jpg', alt: 'Восстановление фар' },
  ],
};

export const LEGAL_TEXT_REQUIRED = {
  privacy: '[LEGAL_TEXT_REQUIRED: PRIVACY_POLICY]',
  consent: '[LEGAL_TEXT_REQUIRED: PD_CONSENT]',
  cookie: '[LEGAL_TEXT_REQUIRED: COOKIE_TEXT]',
};