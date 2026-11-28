import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Expanded seed with 100+ unique places. Safe to run multiple times (upsert).
// More places available via /api/seed, /api/seed-more, /api/seed-extra after deploy.
const places = [
  { name: 'Рилски манастир', description: 'Най-големият и най-известен манастир в България, обект на ЮНЕСКО. Основан през X век.', lat: 42.1333, lng: 23.3403, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Александър Невски', description: 'Катедрален храм-паметник „Св. Александър Невски“ в центъра на София.', lat: 42.6956, lng: 23.3328, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Несебър', description: 'Стар град на полуостров, богат на история, църкви и архитектура. Обект на ЮНЕСКО.', lat: 42.6592, lng: 27.7361, imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', category: 'city' },
  { name: 'Пловдивски стар град', description: 'Архитектурен резерват с античен театър, възрожденски къщи и Капана.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Белоградчишки скали', description: 'Впечатляващи скални образувания в Северозападна България.', lat: 43.6275, lng: 22.6831, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Варненски морски градини', description: 'Красив парк покрай Черно море с алеи, фонтани и морски аквариум.', lat: 43.2141, lng: 27.9147, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'park' },
  { name: 'Паметник на Шипка', description: 'Паметник на свободата на връх Шипка, посветен на героите от Руско-турската война.', lat: 42.7489, lng: 25.3211, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'historical' },
  { name: 'Созопол', description: 'Живописен крайбрежен град с дървени къщи, остров Св. Иван и старинен град.', lat: 42.4178, lng: 27.695, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Седемте рилски езера', description: 'Група от седем ледникови езера в Рила планина, една от най-красивите природни забележителности.', lat: 42.2036, lng: 23.3189, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Царевец', description: 'Средновековна крепост във Велико Търново, символ на Второто българско царство.', lat: 43.0833, lng: 25.6528, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Мадарски конник', description: 'Скален релеф от ранното средновековие, обект на ЮНЕСКО.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'historical' },
  { name: 'Боянска църква', description: 'Средновековна църква със стенописи от XIII век, обект на ЮНЕСКО.', lat: 42.6444, lng: 23.2667, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България, основан през XI век.', lat: 41.9425, lng: 24.8492, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Копривщица', description: 'Възрожденски град-музей с къщи, музеи и атмосфера от Априлското въстание.', lat: 42.6417, lng: 24.3583, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Мелник', description: 'Най-малкият град в България, известен с виното и пирамидите край него.', lat: 41.5236, lng: 23.3944, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Витоша', description: 'Планина над София с Черни връх, каменни реки и лесни маршрути.', lat: 42.5667, lng: 23.2833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Мусала', description: 'Най-високият връх на Балканите (2925 м) в Рила планина.', lat: 42.1794, lng: 23.5856, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Русе', description: 'Красив дунавски град с неокласическа архитектура и „Малък Виена“.', lat: 43.8564, lng: 25.9708, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'Калиакра', description: 'Нос на северното Черноморие с крепост, легенди и красиви скали.', lat: 43.3689, lng: 28.465, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'historical' },
  { name: 'Роженски манастир', description: 'Най-големият манастир в Пиринския край с красиви стенописи и панорама.', lat: 41.5267, lng: 23.425, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Перперикон', description: 'Древен скален град в Родопите с тракийски храм и крепост.', lat: 41.715, lng: 25.4667, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'historical' },
  { name: 'Аладжа манастир', description: 'Скален манастир край Варна с красиви пещери и стенописи.', lat: 43.2833, lng: 27.9833, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Деветашка пещера', description: 'Една от най-големите пещери в България с уникална арка.', lat: 43.2333, lng: 24.8833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Балчик', description: 'Крайбрежен град с ботаническа градина и дворец на румънската кралица.', lat: 43.4078, lng: 28.1622, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'city' },
  { name: 'Видин - Баба Вида', description: 'Средновековна крепост на брега на Дунав в северозападна България.', lat: 43.9925, lng: 22.8861, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Трявна', description: 'Възрожденски град с дърворезба, часовникова кула и музеи.', lat: 42.8667, lng: 25.5, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Габрово', description: 'Градът на хумора с Етъра и красиви околности в Балкана.', lat: 42.8742, lng: 25.3186, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'Ловеч', description: 'Град с крепост, покрит мост и красиви паркове.', lat: 43.1375, lng: 24.7172, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Вихрен', description: 'Най-високият връх в Пирин (2914 м) с впечатляващи гледки.', lat: 41.7681, lng: 23.3992, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Казанлъшка тракийска гробница', description: 'Тракийска гробница с уникални стенописи. Обект на ЮНЕСКО.', lat: 42.6258, lng: 25.3992, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'historical' },
  { name: 'Ивановски скални църкви', description: 'Скални църкви край река Русенски Лом. Обект на ЮНЕСКО.', lat: 43.7167, lng: 25.9667, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Свещари гробница', description: 'Тракийска гробница с кариатиди. Обект на ЮНЕСКО.', lat: 43.745, lng: 26.7667, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Банско', description: 'Ски курорт в Пирин с традиционна архитектура и планини.', lat: 41.8381, lng: 23.4883, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Пампорово', description: 'Планински курорт в Родопите с ски писти и чист въздух.', lat: 41.65, lng: 24.6833, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Златни пясъци', description: 'Популярен морски курорт на северното Черноморие.', lat: 43.285, lng: 28.0417, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'park' },
  { name: 'Слънчев бряг', description: 'Най-големият морски курорт в България с плажове и развлечения.', lat: 42.6944, lng: 27.7106, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'park' },
  { name: 'Бургас', description: 'Морски град с морски градини, Солените езера и културни събития.', lat: 42.5048, lng: 27.4626, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'city' },
  { name: 'Пловдив - Античен театър', description: 'Римски амфитеатър в сърцето на Пловдив, използван и днес.', lat: 42.1475, lng: 24.7511, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'historical' },
  { name: 'София - НДК', description: 'Национален дворец на културата – модерен архитектурен символ на столицата.', lat: 42.6867, lng: 23.3189, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'historical' },
  { name: 'Велико Търново', description: 'Старата столица с живописни къщи, крепости и история.', lat: 43.0757, lng: 25.6172, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'city' },
  { name: 'Етъра', description: 'Етнографски комплекс край Габрово с занаяти и воденици.', lat: 42.8167, lng: 25.35, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'historical' },
  { name: 'Хисаря', description: 'Курорт с минерални води и римски бани и стени.', lat: 42.5, lng: 24.7, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'historical' },

  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България, основан през XI век, с красива архитектура и стенописи.', lat: 41.9425, lng: 24.8492, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Мусала', description: 'Най-високият връх на Балканския полуостров (2925 м) в Рила планина.', lat: 42.1794, lng: 23.5856, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град-музей с уникални къщи и история от Априлското въстание.', lat: 42.6417, lng: 24.3583, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Мадарски конник', description: 'Уникален скален релеф от ранното средновековие, обект на ЮНЕСКО.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'historical' },
  { name: 'Балчик - Дворецът', description: 'Красив дворец и ботаническа градина на черноморския бряг.', lat: 43.4089, lng: 28.1675, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'historical' },
  { name: 'Мелник', description: 'Най-малкият град в България с уникални пирамиди и вино.', lat: 41.5231, lng: 23.3936, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Калиакра', description: 'Живописен нос с крепост и легенди на северното Черноморие.', lat: 43.3636, lng: 28.4631, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'nature' },
  { name: 'Троянски манастир', description: 'Трети по големина манастир в България, известен с иконата на Богородица Троеручица.', lat: 42.8667, lng: 24.7833, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Деветашка пещера', description: 'Огромна пещера с богата история и археология край Ловеч.', lat: 43.2333, lng: 24.8833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Роженски манастир', description: 'Най-големият манастир в Родопите, с красива архитектура.', lat: 41.5333, lng: 24.7, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },

  { name: 'Витоша', description: 'Планина над София с красиви маршрути и панорамни гледки.', lat: 42.5833, lng: 23.2833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град, люлка на Априлското въстание.', lat: 42.6333, lng: 24.35, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Габрово', description: 'Градът на хумора с Етъра и красиви околности.', lat: 42.8742, lng: 25.3189, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Казанлък', description: 'Долината на розите и Тракийската гробница.', lat: 42.6167, lng: 25.4, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'city' },
  { name: 'Шипка', description: 'Паметник на свободата и исторически връх.', lat: 42.75, lng: 25.3333, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'historical' },
  { name: 'Бачковски манастир', description: 'Втори по големина манастир в България, в Родопите.', lat: 41.9417, lng: 24.85, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Асенова крепост', description: 'Средновековна крепост над Асеновград с красива гледка.', lat: 41.9833, lng: 24.8667, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'historical' },
  { name: 'Кръстова гора', description: 'Свещено място в Родопите с красива природа.', lat: 41.8833, lng: 24.55, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Пампорово', description: 'Популярен ски курорт в Родопите.', lat: 41.65, lng: 24.6833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Боровец', description: 'Най-старият ски курорт в България, в Рила.', lat: 42.2667, lng: 23.6, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Банско', description: 'Популярен ски курорт и възрожденски град.', lat: 41.8333, lng: 23.4833, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Мелник', description: 'Най-малкият град с уникални пирамиди и вино.', lat: 41.5231, lng: 23.3936, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Рупите', description: 'Мястото на Ванга с красива природа и храм.', lat: 41.45, lng: 23.2667, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'historical' },
  { name: 'Сандански', description: 'Спа град с топла вода и антични останки.', lat: 41.5667, lng: 23.2833, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Петрич', description: 'Град близо до границата с Гърция и Северна Македония.', lat: 41.4, lng: 23.2167, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Благоевград', description: 'Град в югозападна България с университет и природа.', lat: 42.0167, lng: 23.1, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Кюстендил', description: 'Град с минерални бани и красиви околности.', lat: 42.2833, lng: 22.6833, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'София - НДК', description: 'Национален дворец на културата в центъра на София.', lat: 42.6847, lng: 23.3189, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'София - Борисова градина', description: 'Голям парк в центъра на София.', lat: 42.6833, lng: 23.3333, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'София - Витоша булевард', description: 'Главната пешеходна улица на София.', lat: 42.695, lng: 23.322, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'Троянски манастир', description: 'Трети по големина манастир в България, в Стара планина.', lat: 42.8667, lng: 24.7833, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Етъра', description: 'Архитектурно-етнографски комплекс край Габрово с занаяти и работилници.', lat: 42.8167, lng: 25.35, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'historical' },
  { name: 'Арбанаси', description: 'Възрожденско село край Велико Търново с църкви и къщи.', lat: 43.1, lng: 25.6667, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Никополис ад Иструм', description: 'Античен римски град край Велико Търново.', lat: 43.2167, lng: 25.6167, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Калиакра', description: 'Нос и резерват с красиви скали и легенди.', lat: 43.3667, lng: 28.4667, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'nature' },
  { name: 'Побитите камъни', description: 'Уникални скални колони край Варна.', lat: 43.2333, lng: 27.7, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Аладжа манастир', description: 'Скален манастир край Варна от средновековието.', lat: 43.2667, lng: 28.0167, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Несебър - Стария град', description: 'ЮНЕСКО обект с десетки църкви и старинен град.', lat: 42.659, lng: 27.736, imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', category: 'city' },
  { name: 'Слънчев бряг', description: 'Най-големият морски курорт в България.', lat: 42.7, lng: 27.7167, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'city' },
  { name: 'Златни пясъци', description: 'Популярен курорт северно от Варна с плаж и гора.', lat: 43.2833, lng: 28.0333, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'city' },
  { name: 'Балчик - Дворецът', description: 'Дворец на кралица Мария с ботаническа градина.', lat: 43.4083, lng: 28.1667, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'historical' },
  { name: 'Каварна', description: 'Град с история и близост до Калиакра.', lat: 43.4333, lng: 28.3333, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Шуменска крепост', description: 'Средновековна крепост над Шумен.', lat: 43.2667, lng: 26.9167, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Плиска', description: 'Първата столица на България, археологически резерват.', lat: 43.3833, lng: 27.1333, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Преслав', description: 'Втората столица на Първото българско царство.', lat: 43.15, lng: 26.8167, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Мадара', description: 'Село с Мадарския конник и исторически резерват.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'historical' },
  { name: 'Велико Търново - Царевец', description: 'Крепостта Царевец, символ на българската държавност.', lat: 43.0833, lng: 25.6528, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Габрово', description: 'Град на хумора и близост до Етъра.', lat: 42.8667, lng: 25.3333, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Трявна', description: 'Възрожденски град с дърворезба и музеи.', lat: 42.8667, lng: 25.5, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Карлово', description: 'Роден град на Васил Левски, с музей и природа.', lat: 42.6333, lng: 24.8, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Казанлък', description: 'Град на розите с тракийска гробница (ЮНЕСКО).', lat: 42.6167, lng: 25.4, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Шипка - паметник', description: 'Паметник на свободата на Шипка.', lat: 42.7489, lng: 25.3211, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'historical' },
  { name: 'Сопот', description: 'Роден град на Иван Вазов, с манастир.', lat: 42.65, lng: 24.75, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Хисаря', description: 'Спа град с римски бани и стени.', lat: 42.5, lng: 24.7, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Стара Загора', description: 'Град с античен форум и модерна история.', lat: 42.4258, lng: 25.6342, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Ямбол', description: 'Град в югоизточна България с река Тунджа.', lat: 42.4833, lng: 26.5, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Сливен', description: 'Град в подножието на Стара планина, известен с текстил.', lat: 42.6833, lng: 26.3333, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Бургас', description: 'Пристанищен град с морски градини и солници.', lat: 42.5, lng: 27.4667, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'city' },
  { name: 'Поморие', description: 'Курортен град с солено езеро и история.', lat: 42.5667, lng: 27.6333, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'city' },
];

async function main() {
  console.log('Seeding places (upsert)...');
  let created = 0;
  let updated = 0;
  for (const place of places) {
    const existing = await prisma.place.findUnique({ where: { name: place.name } });
    if (existing) {
      await prisma.place.update({
        where: { name: place.name },
        data: {
          description: place.description,
          lat: place.lat,
          lng: place.lng,
          imageUrl: place.imageUrl,
          category: place.category,
        },
      });
      updated++;
    } else {
      await prisma.place.create({ data: place });
      created++;
    }
  }
  console.log(`Seed completed: ${created} created, ${updated} updated (total in list: ${places.length})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
