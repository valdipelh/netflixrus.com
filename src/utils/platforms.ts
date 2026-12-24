export interface Platform {
  name: string;
  url: string;
  price: string;
  ads: string;
  desc: string;
  logo: string | null;
}

export interface PlatformGroup {
  id: string;
  title: string;
  tone: 'green' | 'yellow' | 'red';
  platforms: Platform[];
}

const logo = (file: string | null) => (file ? `/logo/${file}.png` : null);

/** Сравнение площадок — по prmt/all.md (актуализировано на 2026). */
export const PLATFORM_GROUPS: PlatformGroup[] = [
  {
    id: 'official',
    title: 'Платно и официально',
    tone: 'green',
    platforms: [
      { name: 'Кинопоиск HD', url: 'https://hd.kinopoisk.ru', price: '499–699 ₽/мес', ads: 'без рекламы', desc: 'Новинки, HBO и эксклюзивы в хорошем качестве.', logo: logo('Кинопоиск_HD') },
      { name: 'Okko', url: 'https://okko.tv', price: '499–799 ₽/мес', ads: 'без рекламы', desc: 'Фильмы в 4K и Dolby Vision, премьеры без рекламы.', logo: logo('Okko') },
      { name: 'IVI', url: 'https://ivi.ru', price: '499–699 ₽/мес', ads: 'частично', desc: 'Большая библиотека, включая бесплатный контент с рекламой.', logo: logo('IVI') },
      { name: 'START', url: 'https://start.ru', price: '499–799 ₽/мес', ads: 'без рекламы', desc: 'Российские сериалы и эксклюзивные премьеры.', logo: logo('START') },
      { name: 'Wink', url: 'https://wink.ru', price: '499–799 ₽/мес', ads: 'без рекламы', desc: 'Онлайн ТВ и фильмы в одном сервисе на всех устройствах.', logo: logo('Wink') },
      { name: 'Premier', url: 'https://premier.one', price: '499–599 ₽/мес', ads: 'без рекламы', desc: 'Сериалы ТНТ и эксклюзивный контент онлайн.', logo: logo('Premier') },
      { name: 'Амедиатека', url: 'https://amediateka.ru', price: '599–899 ₽/мес', ads: 'без рекламы', desc: 'Официальный доступ к HBO и мировым сериалам.', logo: logo('Амедиатека') },
      { name: 'Netflix', url: 'https://netflix.com', price: 'от 700 ₽/мес', ads: 'без рекламы', desc: 'Популярный мировой сервис фильмов и сериалов — нужен VPN и зарубежная карта.', logo: logo('Netflix') },
      { name: 'Apple TV+', url: 'https://tv.apple.com', price: '~499 ₽/мес', ads: 'без рекламы', desc: 'Оригинальные фильмы и сериалы Apple.', logo: logo('Apple_TV+') },
      { name: 'Amazon Prime Video', url: 'https://primevideo.com', price: '700–1000 ₽/мес', ads: 'без рекламы', desc: 'Зарубежные фильмы и сериалы онлайн.', logo: logo('Amazon_Prime_Video') },
      { name: 'Disney+', url: 'https://disneyplus.com', price: '700–1000 ₽/мес', ads: 'без рекламы', desc: 'Marvel, Star Wars и Disney — нужен VPN.', logo: logo('Disney+') },
    ],
  },
  {
    id: 'almost-free',
    title: 'Почти бесплатно / без рекламы',
    tone: 'yellow',
    platforms: [
      { name: 'SeriesCast', url: 'https://seriescast.cc', price: '0–300 ₽/мес', ads: 'без рекламы', desc: 'Сериалы онлайн без рекламы, удобный интерфейс, новые релизы.', logo: logo('SeriesCast') },
      { name: 'Кинопаб', url: 'https://kinopub.me', price: '150–300 ₽/мес', ads: 'без рекламы', desc: 'Популярный сервис без рекламы с хорошим качеством видео.', logo: logo('Кинопаб') },
      { name: 'Soap4.me', url: 'https://soap4.me', price: '~0 ₽', ads: 'без рекламы', desc: 'Сериалы онлайн без рекламы, удобное отслеживание.', logo: logo('Soap4.me') },
      { name: 'Lampa', url: 'https://lampa.mx', price: '0 ₽', ads: 'без рекламы', desc: 'Приложение-агрегатор для просмотра через разные источники.', logo: logo('Lampa') },
      { name: 'LazyMedia Deluxe', url: 'https://lazycatsoftware.com', price: '0 ₽', ads: 'без рекламы', desc: 'Android-приложение для просмотра без рекламы.', logo: logo('LazyMedia_Deluxe') },
      { name: 'Zona', url: 'https://zona.ru', price: '0 ₽', ads: 'без рекламы', desc: 'Торрент-стриминг: смотрите, не скачивая файлы.', logo: logo('Zona') },
      { name: 'Filmix', url: 'https://filmix.ac', price: '0–300 ₽', ads: 'в бесплатной версии', desc: 'Бесплатно с рекламой или премиум без рекламы.', logo: logo('Filmix') },
    ],
  },
  {
    id: 'free',
    title: 'Бесплатно / с рекламой',
    tone: 'red',
    platforms: [
      { name: 'HDrezka', url: 'https://hdrezka.ag', price: '0 ₽', ads: 'много рекламы', desc: 'Фильмы и сериалы онлайн бесплатно в хорошем качестве.', logo: logo('HDrezka') },
      { name: 'Rezka (зеркала)', url: 'https://rezka.ag', price: '0 ₽', ads: 'много рекламы', desc: 'Онлайн-кинотеатр через постоянно меняющиеся зеркала.', logo: logo('Rezka') },
      { name: 'LordFilm', url: 'https://lordfilm.lu', price: '0 ₽', ads: 'много рекламы', desc: 'Смотреть фильмы онлайн без регистрации.', logo: logo('LordFilm') },
      { name: 'Kinogo', url: 'https://kinogo.biz', price: '0 ₽', ads: 'много рекламы', desc: 'Большая база фильмов в бесплатном онлайн-кинотеатре.', logo: logo('Kinogo') },
      { name: 'Seasonvar', url: 'https://seasonvar.ru', price: '0 ₽', ads: 'умеренно', desc: 'Сериалы онлайн бесплатно по сезонам.', logo: logo('Seasonvar') },
      { name: 'SerialZona', url: 'https://serialzona.ru', price: '0 ₽', ads: 'много рекламы', desc: 'Подборки сериалов и ссылки на просмотр.', logo: logo('SerialZona') },
      { name: 'VseSeriali', url: 'https://vseseriali.ru', price: '0 ₽', ads: 'мало', desc: 'Агрегатор: найти, где смотреть сериал онлайн.', logo: logo('VseSeriali') },
      { name: 'Zetflix', url: 'https://zetflix.online', price: '0 ₽', ads: 'много рекламы', desc: 'Смотреть фильмы онлайн бесплатно.', logo: logo('Zetflix') },
      { name: 'Kinokrad', url: 'https://kinokrad.co', price: '0 ₽', ads: 'много рекламы', desc: 'Большая база фильмов и сериалов.', logo: logo('Kinokrad') },
      { name: 'Baskino', url: 'https://baskino.me', price: '0 ₽', ads: 'много рекламы', desc: 'Смотреть фильмы бесплатно онлайн.', logo: logo('Baskino') },
      { name: 'Gidonline', url: 'https://gidonline.io', price: '0 ₽', ads: 'много рекламы', desc: 'Старый сайт с фильмами онлайн.', logo: logo('Gidonline') },
    ],
  },
];
