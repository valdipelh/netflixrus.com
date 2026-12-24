# 🎬 NetflixRus.com — Каталог сериалов Netflix на русском

[![Astro](https://img.shields.io/badge/Astro-7.3-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Deploy: rsync+SSH](https://img.shields.io/badge/deploy-rsync%2BSSH-8B5CF6?style=for-the-badge)](https://netflixrus.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

> Все релизы Netflix в одном каталоге — от «Очень странных дел» и «Ведьмака» до свежих премьер 2026 года.  
> Русская озвучка и субтитры, HD–4K качество, без VPN.

🌐 **Сайт:** https://netflixrus.com/  
📺 **Площадка просмотра:** https://sakhtv.club

---

## 🎯 О проекте

`netflixrus.com` — статичный каталог сериалов Netflix на русском языке, собранный на **Astro + Tailwind CSS**.  
Каталог синхронизируется с источником Sakh.TV ежедневно: новые сезоны и премьеры появляются в списке в течение суток после выхода.

### Возможности

| Возможность | Описание |
|-------------|----------|
| 📊 Полный каталог | 179 сериалов Netflix с постерами, рейтингами Кинопоиска и IMDb, описаниями |
| 🌍 Русский язык | Все тайтлы с русской озвучкой или субтитрами |
| 🔎 Поиск по каталогу | Живой поиск по названиям прямо на главной странице |
| 📺 Где смотреть | Ссылки на онлайн-кинотеатры и зеркала Кинопоиска для каждого сериала |
| 💰 3 дня бесплатно | Триал на SakhTV.Club без привязки банковской карты |
| ⚡ Молниеносно | Статический сайт, встроенные стили, preload по вьюпорту |
| ♿ Доступность | skip-link, фокус-обводка, contraste ≥ 4.5:1 на тёмной теме |

---

## 🏗 Архитектура

```mermaid
flowchart TD
    A[Sakh.TV кэш tar.gz] --> B[scripts/sync-netflix.sh]
    B --> C[scripts/build-netflix-data.mjs]
    C --> D[src/data/netflix-serials.json]
    D --> E[Astro сборка npm run build]
    E --> F[dist/ — статика]
    F --> G[scripts/deploy.sh rsync+SSH]
    G --> H[Сервер 91.142.84.40 → netflixrus.com]
    style H fill:#e50914,stroke:#fff,stroke-width:2px
    style D fill:#1e2129,stroke:#e50914
    style F fill:#1e2129,stroke:#06B6D4
```

### Стек технологий

```mermaid
graph LR
    subgraph Build["Сборка и деплой"]
        B1[Node.js + npm]
        B2[Astro static build]
        B3[rsync + SSH]
    end
    subgraph Front["Frontend"]
        F1[Astro 7.3]
        F2[Tailwind CSS 4]
        F3[Manrope Variable font]
        F4[Schema.org JSON-LD]
    end
    subgraph Data["Данные"]
        D1[src/data/netflix-serials.json]
        D2[Sakh.TV кэш CSV]
    end
    Build --> Front
    Data --> Front
    style Build fill:#0b0c0f,stroke:#FF5D01
    style Front fill:#0b0c0f,stroke:#06B6D4
    style Data fill:#0b0c0f,stroke:#e50914
```

---

## 📈 Статистика каталога

```mermaid
pie showData
    title Сериалов Netflix в каталоге
    "Опубликовано" : 179
    "Главная страница" : 1
```

```mermaid
xychart-beta
    title "Рейтинги Кинопоиска по сегментам"
    x-axis ["HD–4K", "Русский перевод", "Без VPN", "Ежедневное обновление"]
    y-axis "Соответствие %" 0 --> 100
    bar [100, 100, 100, 100]
```

| Показатель | Значение |
|------------|----------|
| Сериалов в каталоге | 179 шт. |
| Качество видео | HD → 4K |
| Перевод | Русский (озвучка / субтитры) |
| VPN | Не требуется |
| Обновление каталога | Ежедневно |
| Бесплатный триал | 3 дня на SakhTV.Club |

---

## 📺 Площадки просмотра (2026)

```mermaid
graph TD
    subgraph Официально_Платно["🟢 Платно и официально"]
        O1[Кинопоиск HD]
        O2[Okko]
        O3[IVI]
        O4[START]
        O5[Wink]
        O6[Premier]
        O7[Амедиатека]
        O8[Netflix — VPN+карта]
    end
    subgraph Почти_Бесплатно["🟡 Почти бесплатно / без рекламы"]
        N1[SeriesCast]
        N2[Кинопаб]
        N3[Soap4.me]
        N4[Lampa]
        N5[LazyMedia Deluxe]
        N6[Zona]
        N7[Filmix]
    end
    subgraph Бесплатно_Реклама["🔴 Бесплатно / с рекламой"]
        Z1[HDrezka]
        Z2[Rezka]
        Z3[LordFilm]
        Z4[Kinogo]
        Z5[Seasonvar]
        Z6[SerialZona]
        Z7[VseSeriali]
        Z8[Zetflix]
        Z9[Kinokrad]
        Z10[Baskino]
        Z11[Gidonline]
    end
    style Официально_Платно fill:#1e2129,stroke:#22c55e
    style Почти_Бесплатно fill:#1e2129,stroke:#eab308
    style Бесплатно_Реклама fill:#1e2129,stroke:#ef4444
```

| Группа | Сервис | Цена / мес | Реклама |
|--------|--------|------------|---------|
| Официально | Кинопоиск HD | 499–699 ₽ | без рекламы |
| Официально | Okko | 499–799 ₽ | без рекламы |
| Официально | IVI | 499–699 ₽ | частично |
| Официально | START | 499–799 ₽ | без рекламы |
| Официально | Wink | 499–799 ₽ | без рекламы |
| Официально | Premier | 499–599 ₽ | без рекламы |
| Официально | Амедиатека | 599–899 ₽ | без рекламы |
| Официально | Netflix | от 700 ₽ | без рекламы (VPN) |
| Почти бесплатно | SeriesCast | 0–300 ₽ | без рекламы |
| Почти бесплатно | Кинопаб | 150–300 ₽ | без рекламы |
| Почти бесплатно | Soap4.me | ~0 ₽ | без рекламы |
| Бесплатно | HDrezka / Rezka / LordFilm | 0 ₽ | много рекламы |

---

## 🗂 Структура проекта

```
netflixrus.com/
├── .astro/                 # Кэш сборки Astro (в .gitignore)
├── .claude/                # Конфиг Claude Code
├── data/                   # Исходные CSV-каталоги (в .gitignore)
├── dist/                   # Сборка для продакшена (в .gitignore)
├── scripts/                # Скрипты синхронизации и деплоя (в .gitignore)
│   ├── build-netflix-data.mjs   # Сборка netflix-serials.json из CSV
│   ├── deploy.sh                 # rsync + SSH деплой на сервер
│   ├── sync-netflix.sh           # Скачивание кэша Sakh.TV + сборка данных
│   ├── update-repo.sh            # Пуш репозитория на GitHub
│   └── netflix-originals.mjs     # Курируемый список Netflix-оригиналов
├── netflixrus/             # Статические картинки и инструкция SakhTV.Club
├── node_modules/           # Зависимости npm (в .gitignore)
├── public/                 # Публичные ассеты (лого, фавикон, роботс)
├── src/
│   ├── components/         # Astro-компоненты (Card, Search, Header, Footer)
│   ├── data/
│   │   └── netflix-serials.json # Готовый каталог сериалов (генерируется)
│   ├── layouts/            # Layout.astro с SEO, OG, темами
│   ├── pages/              # Страницы: index.astro, serial/[slug].astro, 404.astro
│   ├── styles/             # global.css (Tailwind + кастомные переменные)
│   └── utils/
│       ├── serials.ts      # Парсинг каталога, зеркала Кинопоиска
│       └── platforms.ts    # Сравнение онлайн-площадок
├── .gitignore              # Исключения из git
├── astro.config.mjs        # Конфиг Astro (сайт, sitemap, Tailwind)
├── package.json            # Зависимости и скрипты npm
├── package-lock.json
├── tsconfig.json
└── README.md
```

### Скрипты npm

```json
{
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview",
  "sync": "bash scripts/sync-netflix.sh",
  "deploy": "npm run build && bash scripts/deploy.sh"
}
```

---

## 🚀 Быстрый старт

```bash
# 1. Клонируем репозиторий
git clone https://github.com/valdipelh/kinoflexreviews.ru.git netflixrus.com
cd netflixrus.com

# 2. Ставим зависимости
npm install

# 3. Запускаем в режиме разработки
npm run dev

# 4. Собираем для продакшена
npm run build

# 5. Предпросмотр сборки
npm run preview
```

---

## 🔄 Синхронизация данных

Каталог обновляется из кэша Sakh.TV:

```bash
# Скачать кэш и пересобрать src/data/netflix-serials.json
npm run sync

# Полный цикл: сборка сайта + деплой на сервер
npm run deploy
```

**Конвейер данных:**

```mermaid
sequenceDiagram
    participant S as Sakh.TV API
    participant Sh as sync-netflix.sh
    participant B as build-netflix-data.mjs
    participant J as netflix-serials.json
    participant A as Astro build
    participant D as Деплой rsync+SSH
    S->>Sh: tar.gz кэш каталога
    Sh->>B: каталог serials.csv
    B->>J: собранный JSON каталога
    J->>A: источник данных для страниц
    A->>D: статика в dist/
    D->>S: сервер netflixrus.com
```

---

## 🤝 Как внести вклад

1. Сделайте fork репозитория
2. Создайте ветку: `git checkout -b feature/ваша-правка`
3. Внесите изменения и проверьте: `npm run dev`
4. Закоммитьте: `git commit -m "feat: описание изменения"`
5. Отправь пул-реквест

**Важно:** папки `scripts/`, `data/`, `.env*`, `node_modules/`, `dist/` добавлены в `.gitignore` и не попадают в коммиты.

---

## 📄 Лицензия

Распространяется под лицензией MIT. См. файл `LICENSE`.

---

> Сделано с ❤️ для просмотра сериалов Netflix на русском языке без VPN.
