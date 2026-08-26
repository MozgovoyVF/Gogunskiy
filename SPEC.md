# SPEC.md — Техническая спецификация проекта «Vasya»

> Системный документ для агентов и разработчиков. Описывает архитектуру, конвенции,
> дизайн-систему, контракты и известный технический долг.
> Актуально на: 2026-08-26. Ветка `fix/spec-audit` (база — `main`).

---

## 1. Назначение

Одностраничный (SPA / long-scroll landing) сайт-визитка ведущего мероприятий
**Василия Гогунского** (`V.Gogunskiy`).

Целевая аудитория: заказчики свадеб, корпоративов, юбилеев, гендер-пати, выпускных.
Основная конверсионная цель — **бронирование видеосозвона** через модальную форму
(две точки входа: hero-экран и блок «Мероприятия»), плюс прямые контакты
(Instagram / Telegram / телефон).

Язык контента — русский. Дизайн — **mobile-first**, тёмная тема, вертикальные
полноэкранные секции с полноразмерными фотографиями, радиальными коричнево-золотыми
градиентами и «стеклянными» (glassmorphism) карточками.

---

## 2. Технологический стек

| Слой | Технология | Версия |
|---|---|---|
| Сборщик | Vite | `^8.1.1` (фактически 8.1.4) |
| Плагин React | `@vitejs/plugin-react` (Oxc) | `^6.0.3` |
| UI | React + React DOM | `^19.2.7` |
| Анимации | `motion` (Motion for React, преемник framer-motion) | `^12.42.2` |
| Слайдер | `swiper` (`swiper/react`) | `^14.0.6` |
| Маски ввода | `react-imask` | `^7.6.1` |
| Стили | Sass (SCSS Modules) | `^1.101.0` |
| Линтер | ESLint flat config + react-hooks + react-refresh + typescript-eslint | `^10.6.0` |
| Форматирование | Prettier (`.prettierrc`) | конфиг без самой зависимости |

**Важно:** `tsconfig.json` **отсутствует**, проверки типов (`tsc`) в проекте нет.
Файлы `.tsx`/`.ts` транспилируются Vite/Oxc без тайпчека; типы в коде носят
документирующий характер.

Пакеты `typescript` и `typescript-eslint` стоят **только ради парсера ESLint** —
штатный espree не понимает синтаксис TS. Правила подключены без type-aware режима
(`tseslint.configs.recommended`, без `parserOptions.project`), поэтому tsconfig не нужен
и линт остаётся быстрым. Полноценный strict-тайпчек — отдельная задача, см. §12.

---

## 3. Команды

```bash
npm install        # установка зависимостей
npm run dev        # dev-сервер Vite (HMR)
npm run build      # прод-сборка в ./dist
npm run preview    # локальный просмотр собранного ./dist
npm run lint       # eslint . (сейчас проходит чисто, exit 0)
```

Текущий размер прод-сборки (проверено):

```
dist/index.html                        2.94 kB │ gzip:   1.14 kB
dist/assets/BookingModal-*.css         3.90 kB │ gzip:   1.34 kB
dist/assets/index-*.css               36.51 kB │ gzip:   5.56 kB
dist/assets/BookingModal-*.js         68.64 kB │ gzip:  19.90 kB
dist/assets/index-*.js               423.91 kB │ gzip: 133.34 kB
```

`BookingModal` вынесен в отдельный чанк через `React.lazy` и монтируется **только после
первого клика** по CTA (см. §5). До клика чанк не запрашивается — сохраняйте это
поведение при рефакторинге.

---

## 4. Структура проекта

```
.
├── index.html                  # точка входа Vite: preload шрифтов и hero.avif, <title>
├── vite.config.js              # минимальный конфиг: только plugin-react
├── eslint.config.js            # flat config; покрывает ТОЛЬКО **/*.{js,jsx}
├── .prettierrc                 # semi, singleQuote, printWidth 100, tabWidth 2
├── package.json
├── public/                     # статика, копируется в dist как есть
│   ├── robots.txt
│   ├── fonts/                  # PlayfairDisplay.woff2, SnellRoundhandPro-Medium.woff2
│   ├── images/                 # фоны секций в 3 форматах: .avif / .webp / .png|jpg
│   │   └── feedback/           # скриншоты отзывов feedback1..4 (.avif/.webp/.PNG)
│   └── svg/                    # иконки: arrow, arrowSubmit, bag, cake, dummy,
│                               #         line1 (подчёркивание), rings, student
├── dist/                       # артефакт сборки (в .gitignore)
├── .continue/                  # правила Continue-агента (в .gitignore), см. §13
└── src/
    ├── main.jsx                # createRoot + StrictMode
    ├── App.jsx                 # композиция секций, useFixedVh(), стейт BookingModal
    ├── index.css               # CSS-переменные, @font-face, сброс body, #root,
    │                           #   блок prefers-reduced-motion
    ├── styles/
    │   └── _glass.scss         # миксины card / sheen / top-accent (glassmorphism)
    ├── hooks/
    │   ├── useFixedVh.ts       # стабильная --vh для мобильных браузеров
    │   └── useLockBodyScroll.ts# блокировка скролла под оверлеями
    └── components/
        ├── Hero/               # 1-й экран, имя, слоган, CTA (onBookingClick)
        ├── About/              # «ОБО МНЕ», карточка статистики (8+ / 200+ / 100%)
        ├── Info/               # «Профессионально пою и играю на гитаре»
        ├── Scream/             # «По образованию я инженер компьютерных сетей»
        ├── History/            # «За 200+ мероприятий…»
        ├── Event/              # «МЕРОПРИЯТИЯ» — 5 типов событий + CTA
        ├── Preparation/        # FAQ-аккордеон о подготовке
        │   └── Accordeon/Accordion.tsx
        ├── Feedback/           # «ОТЗЫВЫ» + Swiper-слайдер
        │   └── Slider/Slider.tsx
        ├── Contacts/           # 3 кнопки-ссылки
        └── BookingModal/       # форма бронирования (lazy, портал в document.body)
```

**Конвенция файлов:** один компонент = папка `ComponentName/` с
`ComponentName.tsx` + `ComponentName.module.scss`. Экспорт — **именованный**
(`export const Hero = () => …`), не default. Исключение: `App.jsx` — default export.

Обратите внимание на опечатку в имени директории: `Preparation/Accordeon/` (не `Accordion`),
при этом сам файл — `Accordion.tsx`. Импорт: `./Accordeon/Accordion`.

---

## 5. Архитектура приложения

Приложение полностью статическое и **не имеет роутинга, стора и API-слоя**.
Единственный сетевой вызов — POST формы бронирования.

```
main.jsx
 └── <StrictMode>
      └── App                          ← useFixedVh(); стейт isBookingOpen / isBookingMounted
           └── <MotionConfig reducedMotion="user">
                ├── <div>              ← обёртка секций (единственный flex-потомок #root)
                │    ├── Hero          ← onBookingClick
                │    ├── About
                │    ├── Info
                │    ├── Scream
                │    ├── History
                │    ├── Event         ← onBookingClick
                │    ├── Preparation
                │    │    └── Accordion (items[] определены в Preparation.tsx)
                │    ├── Feedback
                │    │    └── Slider (slides[] определены в Feedback.tsx)
                │    │         └── useLockBodyScroll(fullscreen)
                │    └── Contacts
                └── {isBookingMounted && Suspense → lazy(BookingModal)}
                                        → createPortal(document.body)
```

Ключевые особенности потока данных:

- **Весь контент захардкожен в JSX/константах компонентов.** CMS, i18n, конфигов нет.
  Тексты правятся прямо в `.tsx`.
- **BookingModal — один инстанс**, состояние поднято в `App`. Обе CTA (`Hero` и `Event`)
  получают колбэк `onBookingClick: () => void`. Третью точку входа добавлять так же.
- **`isBookingMounted` отделён от `isBookingOpen` намеренно.** Модалка не монтируется до
  первого клика (иначе `lazy` резолвится сразу при загрузке страницы и код-сплиттинг
  ничего не даёт), но после первого открытия остаётся в дереве — иначе `AnimatePresence`
  не успевает проиграть анимацию закрытия.
- `<MotionConfig reducedMotion="user">` глобально отключает transform-анимации motion
  для пользователей с системной настройкой «уменьшить движение». Обёртка `<div>` внутри
  обязательна: `MotionConfig` не рендерит DOM-узел, и без неё секции стали бы
  flex-элементами `#root`, что меняет раскладку.
- Модалка рендерится через `createPortal` в `document.body`, поэтому её позиционирование
  не зависит от `overflow: hidden` секций.

---

## 6. Дизайн-система

### 6.1 CSS-переменные (`src/index.css`)

```css
--text:    #fff;      /* основной текст */
--text-g:  #efd171;   /* золотой акцент (фамилия в hero) */
--text-dg: #cdbb84;   /* приглушённое золото — заголовки, слоганы, кнопки */
--border:  rgba(255, 255, 255, 0.08);  /* рамка контейнера на экранах > 1126px */

--font-main:   'Playfair', 'Playfair Fallback', Georgia, 'Times New Roman', serif;
--font-accent: 'Shell', 'Shell Fallback', Arial, sans-serif;   /* рукописный */
```

`--vh` устанавливается из JS (см. §7.1). Все полноэкранные секции используют
`calc(var(--vh, 1vh) * N)` вместо `vh`/`svh`.

### 6.2 Шрифты

Локальные `.woff2` из `public/fonts`, подключены через `@font-face` с
`font-display: optional` и **preload** в `index.html`:

- `Playfair` — `PlayfairDisplay.woff2`, основной серифный.
- `Shell` — `SnellRoundhandPro-Medium.woff2`, рукописный акцент (слоганы, имя «Василий»).

Для обоих объявлены metric-совместимые fallback-семейства
(`Playfair Fallback` от Georgia, `Shell Fallback` от Arial) с `size-adjust` /
`ascent-override` / `descent-override` — для снижения CLS. **Не удаляйте их.**

### 6.3 Контейнер

```css
#root {
  width: 1126px; max-width: 100%; margin: 0 auto;
  min-height: 100svh; display: flex; flex-direction: column;
  text-align: center; box-sizing: border-box;
  border-inline: 1px solid var(--border);
}
```

Фон `html` и `body` — чёрный.

### 6.4 Паттерн секции (повторяется в 9 из 9 секций)

Каждая секция — самостоятельный «слоёный пирог»:

```scss
.section {
  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: calc(var(--vh, 1vh) * N);   /* N = 80 | 90 | 100 */

  background: radial-gradient(circle at center,
    rgb(143, 83, 37) 0%, rgb(84, 49, 22) …%, rgb(0, 0, 0) …%);

  &::before {            /* затемняющий слой ПОВЕРХ фото, ПОД контентом */
    content: ''; position: absolute; inset: 0;
    z-index: 2; pointer-events: none;
    background: linear-gradient(to bottom, …), linear-gradient(to top, …),
                radial-gradient(ellipse at center, …);   /* виньетка */
  }
}
```

**Слои z-index (соблюдать строго):**

| z-index | Что |
|---|---|
| 1 | `.photo` — фоновое фото секции (`position: absolute; inset: 0; pointer-events: none`) |
| 2 | `::before` секции — градиентное затемнение / виньетка |
| 3 | Контент (`.block`, `.header`, `.content`, `.button`) |
| 4 | `.sliderWrapper` в Feedback |
| 100 | `.overlay` BookingModal |
| 1002 | `.fullscreenOverlay` слайдера отзывов |

Высоты секций: Hero `100vh`, About `80`, Info `80`, Scream `90`, History `100`,
Event `100`, Preparation `100`, Feedback `80`, Contacts `90`.

### 6.5 «Стеклянная» карточка (glassmorphism)

Живёт в `src/styles/_glass.scss` — три миксина, подключаются через
`@use '../../styles/glass';` (глубина `../` считается от файла):

| Миксин | Куда ставится | Что делает |
|---|---|---|
| `glass.card` | сам блок | border, диагональный `linear-gradient`, `backdrop-filter: blur(4px) saturate(115%)`, тройной `box-shadow`, `border-radius: 20px` |
| `glass.sheen` | `&::before` | мягкий диагональный блик (`z-index: -1`, `opacity: .65`) |
| `glass.top-accent` | `&::after` | тонкая световая полоса сверху (`top: -1px; left: 12%; width: 42%; height: 2px`) |

```scss
.card {
  position: relative;   // обязательно: ::before/::after позиционируются абсолютно
  isolation: isolate;
  overflow: hidden;

  @include glass.card;

  &::before { @include glass.sheen; }
  &::after  { @include glass.top-accent; }
}
```

`isolation: isolate` и `overflow: hidden` намеренно **не входят** в миксин — они нужны
не только стеклянным блокам и задаются по месту. `isolation` при этом обязателен:
`glass.sheen` использует `z-index: -1`.

Всего в проекте 10 стеклянных блоков: `Hero .button`, `About .content` и `.exp`,
`Info .block`, `Scream .block`, `History .block`, `Event .item` и `.button`,
`Contacts .button`, `Accordion .item`.

### 6.6 Фоновые фотографии

Единый паттерн `<picture>` с прогрессивным форматом:

```jsx
<picture>
  <source srcSet="/images/<name>.avif" type="image/avif" />
  <source srcSet="/images/<name>.webp" type="image/webp" />
  <img src="/images/<name>.png" width={900} height={1350} alt=""
       loading="lazy" decoding="async" />
</picture>
```

Hero — исключение: `loading="eager"`, `fetchPriority="high"` + `<link rel="preload">`
в `index.html` (LCP-элемент).

`alt=""` намеренно пустой — фотографии декоративные.
Все фото объявлены `width={900} height={1350}` (aspect-ratio 900/1350 = 2:3);
позиционирование задаётся в SCSS через `padding-left/right` в процентах и `transform: scale()`.

Соответствие секция → файл:

| Секция | Файл |
|---|---|
| Hero | `hero.*` |
| About | `about.*` |
| Info | `info.*` |
| Scream | `scream.*` |
| History | `histor.avif/.webp/.jpg` (файлы `history.*` удалены как неиспользуемые) |
| Event | `event.*` |
| Preparation | `preparation.avif/.webp/.PNG` ⚠ (регистр расширения) |
| Feedback | `feedback.*` |
| Contacts | `contacts.*` |

---

## 7. Хуки

### 7.1 `useFixedVh()` — `src/hooks/useFixedVh.ts`

Вызывается **один раз в `App`**. Пишет `--vh = window.innerHeight * 0.01` в
`document.documentElement`.

Ключевая логика: пересчёт происходит **только при изменении ширины окна**
(`window.innerWidth !== lastWidth`), а не на каждый `resize`. Это сознательно
защищает от «прыжков» вёрстки на мобильных, где сворачивание/разворачивание адресной
строки триггерит `resize` с изменённой высотой. Дополнительно слушается
`orientationchange` c `setTimeout(setVh, 150)`.

Оба слушателя и таймер `orientationchange` корректно снимаются в cleanup.

### 7.2 `useLockBodyScroll(locked: boolean)` — `src/hooks/useLockBodyScroll.ts`

Блокирует скролл `html`/`body`, ставит `overscroll-behavior: none`, компенсирует
ширину скроллбара через `padding-right` на `body` (десктоп). Сохраняет предыдущие
inline-значения и восстанавливает их в cleanup.

Намеренно **не вызывает `scrollTo`** при разблокировке — позиция не менялась,
скачка нет. Не заменяйте на подход с `position: fixed`.

Потребители: `Slider` (фуллскрин отзывов), `BookingModal`.

---

## 8. Компоненты — детально

### 8.1 `Hero`

**Props:** `{ onBookingClick: () => void }`.

Первый экран, `height: calc(var(--vh) * 100)`, `flex-direction: column; justify-content: space-between`.

- `.header`: «Василий» (`--font-accent`, 40px) / «ГОГУНСКИЙ» (`--text-g`, 44px, 700) /
  регалии «Ведущий • Вокалист • Гитарист» через `.regalCircle` (10px круг, `--text-dg`).
- `.photo`: фото на всю секцию, `height: calc(var(--vh) * 92)`, `transform: scale(0.8) translateY(-10%)`.
- `.bottom`: анимированные строки «События проходят.» (`--text-dg`) и «Эмоции остаются.» (`--text`),
  32px; появляются с `delay: 0.5` и `1.5` соответственно.
- CTA-кнопка «ЗАБРОНИРОВАТЬ ВИДЕОСОЗВОН» + `/svg/arrow.svg`; текст пульсирует
  бесконечно (`scale: [1, 1.13, 1]`, `repeatDelay: 1.5`, `delay: 2`). По клику —
  `onBookingClick()`; сама модалка живёт в `App`.

### 8.2 `About`

- `.header`: «ОБО МНЕ» (30px, `--text-dg`) + «Инженер, которого позвало правое полушарие»
  (`--font-accent`, 18px).
- `.content` — стеклянная карточка шириной `40%`, слева; внутри `.top` — grid из трёх
  `.exp`-плашек: «8+ ЛЕТ ОПЫТА», «200+ СЧАСТЛИВЫХ СОБЫТИЙ», «100% ОТДАЧИ И ЭНЕРГИИ».
  Каждая при попадании во вьюпорт «дрожит» (`x: [0,-5,5,-3,3,-2,2,0]`) с задержками 1 / 1.5 / 2 с.
- `.bot`: имя, короткая биография (Карелия), рукописный `.slogan` «чувствовать настоящее»
  с `transform: rotate(-10deg)` и подчёркиванием через `content: url('/svg/line1.svg')` в `::before`.
- Фото появляется через `opacity 0→1` за 3 секунды, `padding-left: 40%`.

### 8.3 `Info` / `Scream` / `History` — «текстовые» секции

Один паттерн: единственный `motion.div.block`, который въезжает из-за края с блюром:

```jsx
initial={{ x: ±100, opacity: 0, filter: 'blur(16px)' }}
whileInView={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
viewport={{ once: true, amount: 0.4 }}
transition={{ duration: 1.4, ease: 'easeOut' }}
```

| Секция | Направление | Фото сдвинуто | Содержание |
|---|---|---|---|
| `Info` | `x: 100` (справа) | `padding-right: 30%` | «Профессионально пою и играю на гитаре» + список увлечений |
| `Scream` | `x: -100` (слева) | `padding-left: 30%` | «По образованию я инженер компьютерных сетей» / «Но правое полушарие» |
| `History` | `x: 100` (справа) | — | «За 200+ мероприятий…» / «будто оно единственное» |

Рукописные слоганы во всех трёх — `--font-accent` + `rotate(-3…-10deg)` +
`line1.svg` в `::before` с адаптивным `scale`/`left` по брейкпоинтам 420px / 500px.

### 8.4 `Event`

**Props:** `{ onBookingClick: () => void }`.

Заголовок «МЕРОПРИЯТИЯ», подзаголовок «Какие события я провожу».

Пять карточек `.item`, каждая — иконка + заголовок + описание капсом:

| # | Иконка | Заголовок | Анимация: `x` / `delay` |
|---|---|---|---|
| 1 | `/svg/rings.svg` 35×35 | Свадьбы | `-300` / `0` |
| 2 | `/svg/bag.svg` 30×30 | Корпоративы | `+300` / `0.5` |
| 3 | `/svg/cake.svg` 35×35 | Юбилеи | `-300` / `1` |
| 4 | `/svg/dummy.svg` 32×32 | Гендер - Пати | `+300` / `1.5` |
| 5 | `/svg/student.svg` 40×40 | Выпускные (ВУЗы) | `-300` / `2` |

Все — `blur(16px) → 0`, `duration: 1.4`, `viewport={{ once: true }}`.
Внизу — вторая CTA-кнопка, вызывающая тот же `onBookingClick`.

Обёртка иконки — `.iconBox`, сама картинка — `.icon`. Правило `.item .iconBox { flex: 0 0 20% }`
в медиазапросе `(width > 630px)` целится именно в обёртку.

### 8.5 `Preparation` + `Accordion`

`Preparation.tsx` содержит массив `items: { title, content: ReactNode }[]` — четыре FAQ:

1. «Как сделать меня ведущим вашего события?»
2. «Вы доверили мне свое событие. Что дальше?»
3. «А сколько будет стоить?»
4. «Вы работаете со своим диджеем?»

`content` — JSX-фрагменты с `<br />`, поэтому массив живёт в `.tsx`, а не в JSON.

`Accordion.tsx`:
- Один открытый элемент за раз: `useState<number | null>(openIndex)`, повторный клик закрывает.
- `PlusIcon` — inline SVG-крест, поворачивается на 45° при открытии (`duration: 0.3`).
- Раскрытие — `AnimatePresence` + варианты `open: { height: 'auto', opacity: 1 }` /
  `collapsed: { height: 0, opacity: 0 }`, `ease: [0.4, 0, 0.2, 1]`, `0.35s`.
- Появление элементов — каскад `delay: idx * 0.4`.
- Заголовок пункта — настоящий `<button type="button">` с `aria-expanded` и
  `aria-controls={'content-'+idx}`, поэтому клавиатура работает без своего `onKeyDown`.
  В SCSS сброшены дефолтные стили кнопки и добавлен `:focus-visible`.

### 8.6 `Feedback` + `Slider`

`Feedback.tsx` собирает `slides` из массива `FEEDBACK_FILE_NUMBERS = [1, 2, 3, 4, 3]` —
пятый слайд намеренно повторяет третий, пока нет пятого скриншота. Каждый слайд несёт
три пути: `avif`, `webp` и `src` (`.PNG`-фолбэк).

`Slider.tsx` (самый сложный компонент проекта):

- **Основной Swiper**: `slidesPerView: 1.35`, `centeredSlides`, `loop`, `speed: 400`,
  `grabCursor`, `longSwipes={false}`, `threshold: 15`.
  Брейкпоинты: `320 → 1.25/8px`, `400 → 1.35/12px`, `520 → 1.45/14px`.
- **Неактивные слайды** приглушены чистым CSS через глобальный класс Swiper:
  `.slideInner { transform: translateY(-18%) scale(0.82); opacity: .55; filter: blur(1.5px) brightness(.8); pointer-events: none }`,
  а `:global(.swiper-slide-active) .slideInner` возвращает нормальный вид и `pointer-events: auto`.
- **`loopSlides`** (`useMemo`): Swiper требует минимум слайдов для корректного лупа;
  если их меньше `MIN_LOOP_SLIDES = 5`, массив дублируется с суффиксом `-dup-N` в `id`.
  `canLoop = slides.length >= 3`.
- **Фуллскрин**: клик по активному слайду → `openFullscreen()` запоминает
  `mainSwiper.realIndex`, предзагружает `slide.avif ?? slide.src` через `new Image()`, поднимает оверлей
  (`position: fixed`, `100lvh`, `z-index: 1002`) со **вторым** Swiper'ом (только оригинальные слайды).
- **Закрытие**: `closeFullscreen()` сначала синхронизирует основной слайдер
  (`slideToLoop(fullscreenIndex, 0)`), затем ставит `isClosing` и через `setTimeout(280)`
  размонтирует — чтобы не было видно «перескока» под затухающим оверлеем.
  Класс `.noTransition` на время фуллскрина глушит transition основных слайдов.
- **Клавиатура**: `Escape` — закрыть, `ArrowLeft`/`ArrowRight` — навигация.
- Скролл фона блокируется через `useLockBodyScroll(fullscreen)`.
- Зоны-стрелки — фиксированные полосы по краям (`width: 18vw`, min 48px) с градиентом
  и `aria-label`; кнопка закрытия — круг 44×44 в правом верхнем углу.

Слайды (и в ленте, и в фуллскрине) рендерятся через `<picture>` с avif → webp → PNG.
`.slideInner picture { display: block }` обязателен: инлайновая обёртка добавляла бы
baseline-щель под картинкой. У фуллскрина обёртка `.fullscreenPicture` — сама flex-контейнер
с `max-height: 100%`, иначе `max-height` картинки не от чего считать.

### 8.7 `Contacts`

Три `motion.a`-кнопки, выезжающие сверху (`y: -100 → 0`, blur, `delay` 0 / 0.5 / 1):

| Подпись | href | Атрибуты |
|---|---|---|
| ЗАПРЕЩЕННАЯ СЕТЬ | `https://instagram.com/konechno_vasiaa` | `target="_blank" rel="noopener noreferrer"` |
| ТЕЛЕГРАМ | `https://t.me/Konechno_vasiaa` | `target="_blank" rel="noopener noreferrer"` |
| ПОЗВОНИТЬ | `tel:+79992113487` | — |

### 8.8 `BookingModal`

Загружается лениво, рендерится в портал `document.body`.

**Props:** `{ isOpen: boolean; onClose: () => void }`.

**Состояние:** `values` (`name`, `phone`, `telegram`), `errors`, `isSubmitting`,
`submitError`, `isSuccessfullySubmitted`, `isBodyLocked`.

**Тонкий момент со скроллом:** блокировка привязана к отдельному стейту `isBodyLocked`,
а **не** к `isOpen`. Взводится в теле рендера (`if (isOpen && !isBodyLocked) setIsBodyLocked(true)` —
штатный паттерн React для подстройки стейта под смену пропа, а не эффект), снимается в
`AnimatePresence.onExitComplete`. Иначе страница дёргается до окончания exit-анимации.
Не «упрощайте» это до `useLockBodyScroll(isOpen)`.

**Сброс формы** тоже живёт в `onExitComplete`: если сбрасывать по `isOpen`, экран
«Заявка отправлена» на глазах пользователя превращается обратно в форму во время
анимации закрытия.

**Валидация** (функция `validateForm`, вся клиентская, `noValidate` на форме):

| Поле | Правило | Сообщение об ошибке |
|---|---|---|
| `name` * | непустое | «Введите имя» |
| | `length >= 2` | «Имя должно содержать минимум 2 символа» |
| | `/^[а-яёa-z\s-]+$/i` | «Имя может содержать только буквы, пробелы и дефис» |
| `phone` * | цифр > 1 | «Введите номер телефона» |
| | ровно 11 цифр, начинается с `7` | «Введите корректный номер телефона» |
| `telegram` | необязательно; если задан — `/^[a-z][a-z0-9_]{4,31}$/i` | «Логин должен начинаться с буквы и содержать 5–32 символа» |

- Телефон — `IMaskInput` с маской `+{7} (000) 000-00-00`, `unmask={true}`,
  значение приходит в `onAccept` уже без маски.
- Telegram: на `blur` автоматически добавляется `@`, при отправке `@` срезается
  (`normalizeTelegram`).
- Ошибка поля сбрасывается при первом же изменении этого поля.

**Контракт с бэкендом:**

```
POST /api/booking.php
Content-Type: application/json

{
  "name":     "Иван",          // trim()
  "phone":    "+79991234567",  // только цифры, с ведущим "+"
  "telegram": "username"       // без "@", либо null
}
```

Успех = любой `response.ok`. Тело ответа не разбирается. При `!ok` или сетевой ошибке —
`console.error` + сообщение «Не удалось отправить заявку. Попробуйте ещё раз или
свяжитесь с нами напрямую.»

⚠ **Обработчика `/api/booking.php` в репозитории нет и прокси в `vite.config.js` не настроен.**
Предполагается, что на проде статика раздаётся вместе с PHP-скриптом. В dev-режиме
отправка формы всегда падает в `submitError`.

**A11y:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby={useId()}`, `tabIndex={-1}`,
`aria-invalid` / `aria-describedby` на полях, `aria-label="Закрыть модальное окно"`.
Закрытие — по `onMouseDown` на оверлее (внутри модалки — `stopPropagation`) и по `Escape`.
`onTouchMove` на оверлее гасит скролл вне `.modal`.

Фокус при открытии уводится **на сам диалог**, а не на первый input — иначе на мобильных
сразу выскакивает клавиатура. При закрытии возвращается на элемент, с которого открыли.
`Tab` замкнут внутри модалки по списку `FOCUSABLE_SELECTOR`.

---

## 9. Анимации — используемые паттерны

Библиотека — `motion/react` во всех компонентах без исключения.

1. **Въезд с блюром** (основной паттерн секций):
   `initial={{ x|y: ±100…300, opacity: 0, filter: 'blur(16px)' }}` →
   `whileInView={{ …, filter: 'blur(0px)' }}`, `duration: 1.4`, `ease: 'easeOut'`.
2. **`viewport={{ once: true }}`** — везде. Анимации не переигрываются при обратном скролле.
   Где важен порог — `amount: 0.2 | 0.4 | 0.6`.
3. **Каскад** — через `delay` (0 / 0.5 / 1 / 1.5 / 2 или `idx * 0.4`). `staggerChildren` не используется.
4. **Пульсация CTA** — `scale: [1, 1.13, 1]`, `repeat: Infinity`, `repeatDelay: 1.5`, `delay: 2`.
   В `Hero` — через `animate`, в `Event` — через `whileInView`.
5. **Дрожание** — `x: [0, -5, 5, -3, 3, -2, 2, 0]`, `duration: 0.6` (плашки `.exp` в About).
6. **`AnimatePresence`** — модалка (fade + `y`/`scale`, `ease: [0.22, 1, 0.36, 1]`)
   и аккордеон (`height: auto ↔ 0`).

7. **`prefers-reduced-motion`** учитывается на двух уровнях:
   `<MotionConfig reducedMotion="user">` в `App` гасит transform/layout-анимации motion,
   а media-запрос в конце `src/index.css` — оставшиеся CSS-переходы и `@keyframes`
   (слайдер, аккордеон). Новые анимации отдельной обработки не требуют.

---

## 10. Адаптивность

Подход **mobile-first**: базовые стили написаны под узкий экран, десктоп получает
контейнер `1126px` и расширения через `@media (width > …)`.

Используемые брейкпоинты (нестандартизованы, разбросаны по файлам):

| Запрос | Где |
|---|---|
| `(width < 350px)` | About (`.exp`, `.name`), Info (`.description`) |
| `(width < 430px)` | Accordion (`.header`, `.iconBox` → 55px) |
| `(max-width: 480px)` | Slider, BookingModal |
| `(width > 380/420/430/450/500/580/600/630px)` | About, Info, Scream, History, Event, Preparation |

Секции без медиа-запросов вообще: `Hero`, `Feedback`, `Contacts`.

> При рефакторинге имеет смысл свести к 3–4 именованным точкам в SCSS-переменных.
> Сейчас смешаны синтаксисы range (`width > N`) и классический (`max-width: N`).

---

## 11. Сборка и деплой

- `npm run build` → `dist/`. Vite копирует `public/` как есть, поэтому все пути к
  ассетам — **абсолютные от корня** (`/images/…`, `/svg/…`, `/fonts/…`).
- `base` в `vite.config.js` не переопределён → сайт обязан раздаваться **из корня домена**.
  При деплое в подпапку нужно выставить `base`.
- Код-сплиттинг: `BookingModal` — отдельный чанк (js + css).
- `dist/` и `.continue/` в `.gitignore`; при этом `dist/` физически лежит в рабочей копии.
- `public/robots.txt` разрешает индексацию целиком; строка `Sitemap:` ждёт боевого домена.
- Для работы формы на проде нужен серверный `/api/booking.php` (в репозитории отсутствует).

---

## 12. Известные проблемы и технический долг

Аудит от 2026-08-26 закрыт в ветке `fix/spec-audit`. Ниже — что осталось.

Проверки: `npm run lint` и `npm run build` проходят чисто; браузерный смоук-тест
(Playwright, 13 проверок: рендер секций, открытие модалки по CTA, ленивая загрузка чанка,
блокировка скролла, закрытие по Escape, раскрытие аккордеона с клавиатуры, `<picture>`
в слайдере, favicon) — без ошибок консоли и упавших запросов.

### Блокеры продакшена

1. **Бэкенда формы нет.** `BookingModal` шлёт `POST /api/booking.php`, но обработчика
   в репозитории нет и прокси в `vite.config.js` не настроен. В dev отправка всегда
   падает в `submitError`. Пока это не решено, конверсионная цель сайта не работает.
2. **Нужен боевой домен** — от него зависят: абсолютные `og:url` / `og:image`
   (относительный `og:image` часть краулеров не резолвит), `canonical`,
   строка `Sitemap:` в `robots.txt` и сам `sitemap.xml`. Все места помечены TODO
   в `index.html` и `public/robots.txt`.
3. **Нет OG-картинки 1200×630.** Сейчас в превью отдаётся вертикальный
   `hero.png` 1600×2400 — соцсети обрежут его по-своему. Нужен дизайн-ассет.

### Производительность

4. **PNG-фолбэки огромны.** `about.png` — 9.7 МБ, `info.png` — 3.8 МБ, `hero.png` — 3.1 МБ.
   Отдаются только браузерам без avif/webp, но такой браузер получит десятки мегабайт.
   Стоит пережать до разумного размера или отказаться от PNG в пользу jpg.
5. **Репозиторий весит ~65 МБ** из-за этих же картинок в истории — первый `git clone`
   и `git push` заметно долгие.

### Инструментарий

6. **Тайпчека нет.** `typescript` стоит только как парсер для ESLint; `tsconfig.json`
   отсутствует, `tsc --noEmit` не запускается. Полноценный strict-режим — отдельная
   задача: скорее всего вскроет десятки ошибок типов.
7. **Тестов нет.** `.continue/rules/tests.md` описывает Vitest + React Testing Library,
   но ни инфраструктуры, ни тестов в проекте нет. Регрессии ловятся только вручную.
8. **Prettier сконфигурирован, но не установлен** и не подключён к npm-скриптам.
   `main.jsx` до сих пор частично без `;` — наследие шаблона Vite.

### Контент и архитектура

9. **Пятый отзыв дублирует третий** (`FEEDBACK_FILE_NUMBERS = [1, 2, 3, 4, 3]`) —
   осознанное решение заказчика, пока нет пятого скриншота.
10. **Весь контент захардкожен** в JSX компонентов: тексты секций, FAQ, список
    мероприятий, контакты. Единого места для правок нет. Для лендинга такого размера
    это приемлемо, но при росте числа правок стоит вынести в отдельный модуль данных.
11. **Брейкпоинты не унифицированы**: смешаны range-синтаксис (`width > 450px`) и
    классический (`max-width: 480px`), точки разбросаны от 350 до 630px по восьми
    файлам. Просится набор SCSS-переменных.

## 13. Конвенции для агентов

### Из `.continue/rules/` (проектные правила, применять при любых правках)

**Качество и стиль:**
- DRY без переусложнения; читаемость важнее «умности».
- Ранние возвраты вместо вложенных `if`.
- Понятные имена без сокращений (кроме `id`, `url`, `ref`).
- Комментарии объясняют «почему», а не «что».
- **Не добавлять код, который не просили** — никаких абстракций «на будущее».
- При правках сохранять существующий стиль файла.
- О любой новой зависимости — предупреждать явно.

**React:**
- Только функциональные компоненты. Пропсы — отдельным `type Props = {…}`.
- Деструктуризация пропсов в сигнатуре.
- Корректные зависимости хуков; не глушить `react-hooks`.
- `useMemo`/`useCallback` — только при реальной необходимости.
- Стабильный `key` в списках (не index, если список меняется).
- Логику выносить в кастомные хуки `useXxx`.

**TypeScript:**
- Подразумевается `strict: true`; `any` и `@ts-ignore` запрещены.
- `type` для union/пропсов, `interface` для расширяемых контрактов.
- Никаких `enum` — `as const` или union строк.
- Импорты типов — через `import type { … }`.

**Тесты** (если будут вводиться): Vitest + React Testing Library, `getByRole`/`getByLabelText`,
Arrange-Act-Assert.

### Фактические конвенции кода

- Отступ 2 пробела, одинарные кавычки, точки с запятой, ширина 100 (`.prettierrc`).
  ⚠ `main.jsx` частично без `;` — наследие шаблона Vite.
- Именованные экспорты компонентов; стрелочные функции.
- SCSS Modules, `camelCase` в именах классов (`slideInner`, `buttonText`, `closeBtn`).
- Комментарии в коде — на русском.
- Тексты интерфейса — на русском, часто в UPPERCASE через `text-transform: uppercase`.

### Чеклист перед сдачей изменений

```bash
npm run lint     # должен быть exit 0 (покрывает js/jsx/ts/tsx)
npm run build    # должен собраться без ошибок
npm run preview  # визуальная проверка на http://localhost:4173
```

Дополнительно проверять вручную (автотестов нет):
- открытие модалки с обеих CTA, закрытие по Escape / клику по фону / крестику,
  отсутствие скачка страницы и возврат фокуса на кнопку;
- раскрытие аккордеона с клавиатуры (Tab до пункта, Enter/Space);
- фуллскрин-режим слайдера отзывов, синхронизацию индекса при закрытии;
- работу на узком экране (320–430px) — основной сценарий использования;
- что `--vh` не «прыгает» при скролле на мобильном (адресная строка).

**При правках SCSS**, затрагивающих общие визуальные примитивы, полезен приём из
аудита: скомпилировать каждый `.module.scss` через `npx sass --style=compressed` до и
после, разобрать результат в множества деклараций по селекторам и сравнить. Так
рефакторинг отделяется от случайного изменения отрисовки.

---

## 14. Быстрый указатель «где что менять»

| Задача | Файл |
|---|---|
| Текст любой секции | соответствующий `src/components/*/*.tsx` |
| FAQ-вопросы | `src/components/Preparation/Preparation.tsx` (массив `items`) |
| Отзывы (список слайдов) | `src/components/Feedback/Feedback.tsx` (`FEEDBACK_FILE_NUMBERS`) |
| Контакты, соцсети, телефон | `src/components/Contacts/Contacts.tsx` |
| Правила валидации формы | `src/components/BookingModal/BookingModal.tsx` (`validateForm`) |
| Endpoint отправки заявки | `src/components/BookingModal/BookingModal.tsx` (`fetch('/api/booking.php')`) |
| Цвета, шрифты, глобальный сброс, reduced-motion | `src/index.css` |
| Стеклянные карточки (общий вид) | `src/styles/_glass.scss` |
| Порядок секций, стейт модалки | `src/App.jsx` |
| `<title>`, мета-теги, OG, favicon, preload | `index.html` |
| Индексация поисковиками | `public/robots.txt` |
| Фото и иконки | `public/images/`, `public/svg/` |
