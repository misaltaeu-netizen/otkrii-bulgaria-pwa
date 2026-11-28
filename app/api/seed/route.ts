import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Рилски манастир', description: 'Духовното сърце на България. Основан през X век, обект на ЮНЕСКО. Идеален за дневна разходка сред планината.', lat: 42.1333, lng: 23.3406, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80', category: 'monastery' },
  { name: 'Белоградчишки скали', description: 'Впечатляващи скални образувания в Северозападна България. Най-красиви са при залез.', lat: 43.6250, lng: 22.6817, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Царевец', description: 'Средновековна крепост във Велико Търново. Вечерното светлинно шоу е задължително.', lat: 43.0817, lng: 25.6550, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Перперикон', description: 'Древен скален град в Родопите с тракийски храмове и панорамни гледки.', lat: 41.7217, lng: 25.4722, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Седемте рилски езера', description: 'Седем ледникови езера в Рила – едно от най-красивите места в България. Походот от хижата Седемте езера.', lat: 42.1950, lng: 23.3300, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Боянска църква', description: 'Средновековна църква със стенописи от XIII век. Обект на ЮНЕСКО в София.', lat: 42.6447, lng: 23.2650, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80', category: 'church' },
  { name: 'Несебър', description: 'Стар град на полуостров с църкви, дървени къщи и морска атмосфера. Обект на ЮНЕСКО.', lat: 42.6590, lng: 27.7360, imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Созопол', description: 'Живописен крайбрежен град с дървени къщи, остров Св. Иван и красиви залези.', lat: 42.4190, lng: 27.6950, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Александър Невски', description: 'Катедрален храм-паметник в центъра на София. Един от символите на столицата.', lat: 42.6956, lng: 23.3328, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80', category: 'church' },
  { name: 'Пловдивски стар град', description: 'Архитектурен резерват с античен театър, възрожденски къщи и жив Капана.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Мадарски конник', description: 'Скален релеф от ранното средновековие край Шумен. Обект на ЮНЕСКО.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Казанлъшка тракийска гробница', description: 'Тракийска гробница от IV–III в. пр.н.е. с уникални стенописи. Обект на ЮНЕСКО.', lat: 42.6258, lng: 25.3992, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България, основан през XI век.', lat: 41.9425, lng: 24.8492, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80', category: 'monastery' },
  { name: 'Побитите камъни', description: 'Уникален природен феномен край Варна – каменни колони в пустинята.', lat: 43.2333, lng: 27.7, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град-музей с красиви къщи и атмосфера от Априлското въстание.', lat: 42.6417, lng: 24.3583, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Мелник', description: 'Най-малкият град в България. Известен с виното Мелник и пясъчните пирамиди.', lat: 41.5236, lng: 23.3944, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Банско', description: 'Популярен ски курорт в Пирин с автентична архитектура и природа.', lat: 41.8369, lng: 23.4883, imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Велико Търново', description: 'Средновековна столица на България с крепостта Царевец и възрожденски къщи.', lat: 43.0812, lng: 25.629, imageUrl: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Шипка', description: 'Паметник на свободата на връх Шипка. Място с голяма историческа стойност.', lat: 42.7489, lng: 25.3211, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Витоша', description: 'Планина над София с Черни върх, каменни реки и лесни маршрути.', lat: 42.5667, lng: 23.2833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
];

export async function GET() {
  const prisma = new PrismaClient();
  try {
    for (const place of places) {
      await prisma.place.upsert({
        where: { name: place.name },
        update: { description: place.description, imageUrl: place.imageUrl },
        create: place,
      });
    }
    return NextResponse.json({ success: true, count: places.length });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
