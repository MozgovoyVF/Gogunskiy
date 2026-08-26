# SPEC.md — Техническая спецификация проекта «Vasya»

> Системный документ для агентов и разработчиков. Описывает архитектуру, конвенции,
> дизайн-систему, контракты и известный технический долг.
> Актуально на: 2026-08-26. Ветка `main`, коммитов пока нет (`git log` пуст).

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
| Линтер | ESLint flat config + react-hooks + react-refresh | `^10.6.0` |
| Форматирование | Prettier (`.prettierrc`) | конфиг без самой зависимости |

**Важно:** TypeScript-компилятор **не установлен**, `tsconfig.json` **отсутствует**.
Файлы `.tsx`/`.ts` транспилируются Vite/Oxc **без проверки типов**. Установлены только
`@types/react`, `@types/react-dom`, `@types/swiper`. Типы в коде носят документирующий характер.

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
dist/index.html                        0.87 kB │ gzip:   0.41 kB
dist/assets/BookingModal-*.css         3.85 kB │ gzip:   1.32 kB
dist/assets/index-*.css               35.94 kB │ gzip:   5.41 kB
dist/assets/BookingModal-*.js         68.01 kB │ gzip:  19.64 kB
dist/assets/index-*.js               423.31 kB │ gzip: 133.20 kB
```

`BookingModal` вынесен в отдельный чанк через `React.lazy` — это осознанное решение,
сохраняйте его при рефакторинге.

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
│   ├── fonts/                  # PlayfairDisplay.woff2, SnellRoundhandPro-Medium.woff2
│   ├── images/                 # фоны секций в 3 форматах: .avif / .webp / .png|jpg
│   │   └── feedback/           # скриншоты отзывов feedback1..4 (.avif/.webp/.PNG)
│   └── svg/                    # иконки: arrow, arrowSubmit, bag, cake, dummy,
│                               #         line1 (подчёркивание), rings, student
├── dist/                       # артефакт сборки (в .gitignore)
├── .continue/                  # правила Continue-агента (в .gitignore), см. §13
└── src/
    ├── main.jsx                # createRoot + StrictMode
    ├── App.jsx                 # композиция секций + useFixedVh()
    ├── index.css               # CSS-переменные, @font-face, сброс body, #root
    ├── App.css                 # ПУСТОЙ (импортируется в App.jsx)
    ├── hooks/
    │   ├── useFixedVh.ts       # стабильная --vh для мобильных браузеров
    │   └── useLockBodyScroll.ts# блокировка скролла под оверлеями
    └── components/
        ├── Hero/               # 1-й экран, имя, слоган, CTA → BookingModal
        ├── About/              # «ОБО МНЕ», карточка статистики (8+ / 200+ / 100%)
        ├── Info/               # «Профессионально пою и играю на гитаре»
        ├── Scream/             # «По образованию я инженер компьютерных сетей»
        ├── History/            # «За 200+ мероприятий…»
        ├── Event/              # «МЕПРОПРИЯТИЯ» — 5 типов событий + CTA
        ├── Preparation/        # FAQ-аккордеон о подготовке
        │   └── Accordeon/Accordion.tsx
        ├── Feedback/           # «ОТЗЫВЫ» + Swiper-слайдер
        │   └── Slider/Slider.tsx
        ├── Contacts/           # 3 кнопки-ссылки
        └── BookingModal/       # форма бронирования (lazy, портал)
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
      └── App                      ← вызывает useFixedVh() один раз
           ├── Hero                ← локальный state isBookingModalOpen
           │    └── Suspense → lazy(BookingModal)  → createPortal(document.body)
           ├── About
           ├── Info
           ├── Scream
           ├── History
           ├── Event               ← СВОЙ локальный state + СВОЙ инстанс BookingModal
           │    └── Suspense → lazy(BookingModal)
           ├── Preparation
           │    └── Accordion (items[] определены прямо в Preparation.tsx)
           ├── Feedback
           │    └── Slider (slides[] определены прямо в Feedback.tsx)
           │         └── useLockBodyScroll(fullscreen)
           └── Contacts
```

Ключевые особенности потока данных:

- **Весь контент захардкожен в JSX/константах компонентов.** CMS, i18n, конфигов нет.
  Тексты правятся прямо в `.tsx`.
- **BookingModal монтируется дважды** — независимые инстансы в `Hero` и `Event`,
  каждый со своим `useState`. Общего состояния нет. Это работает (открыт всегда один),
  но при добавлении третьей CTA стоит поднять состояние в `App` или ввести контекст.
- Модалка рендерится через `createPortal` в `document.body`, поэтому её позиционирование
  не зависит от `overflow: hidden` секций.

---

## 6. Дизайн-система

### 6.1 CSS-переменные (`src/index.css`)

```css
--text:    #fff;      /* основной текст */
--text-g:  #efd171;   /* золотой акцент (фамилия в hero) */
--text-dg: #cdbb84;   /* приглушённое золото — заголовки, слоганы, кнопки */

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
  border-inline: 1px solid var(--border);   /* ⚠ --border НЕ определена */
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

Дословно повторяющийся блок в `Hero .button`, `About .content`, `About .exp`,
`Event .item`, `Event .button`, `Contacts .button`, `Accordion .item`:

```scss
border: 1px solid rgba(255, 255, 255, 0.24);
background: linear-gradient(135deg,
  rgba(255, 235, 210, 0.11) 0%,
  rgba(255, 255, 255, 0.035) 46%,
  rgba(112, 65, 34, 0.09) 100%);
backdrop-filter: blur(4px) saturate(115%);
-webkit-backdrop-filter: blur(4px) saturate(115%);
box-shadow:
  0 22px 55px rgba(0, 0, 0, 0.22),
  inset 0 1px 0 rgba(255, 255, 255, 0.16),
  inset 0 -1px 0 rgba(0, 0, 0, 0.1);
border-radius: 20px;
isolation: isolate;
overflow: hidden;
```

Плюс два декоративных псевдоэлемента: `::before` — диагональный блик
(`linear-gradient(125deg, …)`, `z-index: -1`, `opacity: .65`) и `::after` —
тонкий световой акцент сверху (`top: -1px; left: 12%; width: 42%; height: 2px`,
`filter: blur(0.5px)`).

> Это главный кандидат на вынос в SCSS-миксин (`@mixin glass-card`). Сейчас
> дублируется ~7 раз копипастой. При рефакторинге — не менять визуальные значения.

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
| History | `histor.avif/.webp/.jpg` ⚠ (не `history.*`) |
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

⚠ Слушатель `orientationchange` в cleanup **не снимается** (передана анонимная функция) —
мелкая утечка, безвредна при единственном инстансе, но при рефакторинге стоит починить.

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

Первый экран, `height: calc(var(--vh) * 100)`, `flex-direction: column; justify-content: space-between`.

- `.header`: «Василий» (`--font-accent`, 40px) / «ГОГУНСКИЙ» (`--text-g`, 44px, 700) /
  регалии «Ведущий • Вокалист • Гитарист» через `.regalCircle` (10px круг, `--text-dg`).
- `.photo`: фото на всю секцию, `height: calc(var(--vh) * 92)`, `transform: scale(0.8) translateY(-10%)`.
- `.bottom`: анимированные строки «События проходят.» (`--text-dg`) и «Эмоции остаются.» (`--text`),
  32px; появляются с `delay: 0.5` и `1.5` соответственно.
- CTA-кнопка «ЗАБРОНИРОВАТЬ ВИДЕОСОЗВОН» + `/svg/arrow.svg`; текст пульсирует
  бесконечно (`scale: [1, 1.13, 1]`, `repeatDelay: 1.5`, `delay: 2`).
- `lazy(BookingModal)` в `<Suspense fallback={null}>`.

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

Заголовок «МЕПРОПРИЯТИЯ» ⚠ (опечатка в исходнике, должно быть «МЕРОПРИЯТИЯ»),
подзаголовок «Какие события я провожу».

Пять карточек `.item`, каждая — иконка + заголовок + описание капсом:

| # | Иконка | Заголовок | Анимация: `x` / `delay` |
|---|---|---|---|
| 1 | `/svg/rings.svg` 35×35 | Свадьбы | `-300` / `0` |
| 2 | `/svg/bag.svg` 30×30 | Корпоративы | `+300` / `0.5` |
| 3 | `/svg/cake.svg` 35×35 | Юбилеи | `-300` / `1` |
| 4 | `/svg/dummy.svg` 32×32 | Гендер - Пати | `+300` / `1.5` |
| 5 | `/svg/student.svg` 40×40 | Выпускные (ВУЗы) | `-300` / `2` |

Все — `blur(16px) → 0`, `duration: 1.4`, `viewport={{ once: true }}`.
Внизу — вторая CTA-кнопка со вторым инстансом `BookingModal`.

⚠ В карточках `className={styles.icon}` навешен и на обёртку `<div>`, и на вложенный `<img>`.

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
- A11y: `role="button"`, `tabIndex={0}`, `aria-expanded`, `aria-controls={'content-'+idx}`.
  ⚠ Обработчика `onKeyDown` нет — активация с клавиатуры не работает (см. §12).

⚠ **`Accordion.tsx` импортирует `framer-motion`**, тогда как все остальные компоненты —
`motion/react`. `framer-motion` отсутствует в `package.json` и доступен только как
транзитивная зависимость пакета `motion`. Сборка проходит, но это хрупко.

### 8.6 `Feedback` + `Slider`

`Feedback.tsx` задаёт массив `slides` из 5 элементов — скриншоты отзывов
`/images/feedback/feedback{1..4}.avif`. ⚠ Пятый слайд дублирует `feedback3.avif`.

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
  `mainSwiper.realIndex`, предзагружает картинку через `new Image()`, поднимает оверлей
  (`position: fixed`, `100lvh`, `z-index: 1002`) со **вторым** Swiper'ом (только оригинальные слайды).
- **Закрытие**: `closeFullscreen()` сначала синхронизирует основной слайдер
  (`slideToLoop(fullscreenIndex, 0)`), затем ставит `isClosing` и через `setTimeout(280)`
  размонтирует — чтобы не было видно «перескока» под затухающим оверлеем.
  Класс `.noTransition` на время фуллскрина глушит transition основных слайдов.
- **Клавиатура**: `Escape` — закрыть, `ArrowLeft`/`ArrowRight` — навигация.
- Скролл фона блокируется через `useLockBodyScroll(fullscreen)`.
- Зоны-стрелки — фиксированные полосы по краям (`width: 18vw`, min 48px) с градиентом
  и `aria-label`; кнопка закрытия — круг 44×44 в правом верхнем углу.

⚠ Слайды рендерятся как голый `<img src="*.avif">` **без `<picture>`-фолбэка**, хотя
`.webp` и `.PNG` версии лежат в `public/images/feedback/`. Браузеры без поддержки AVIF
(Safari < 16) увидят пустые слайды.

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
`submitError`, `isSuccessfullySubmitted`, `portalRoot`, `isMounted`, `isBodyLocked`.

**Тонкий момент со скроллом:** блокировка привязана к отдельному стейту `isBodyLocked`,
а **не** к `isOpen`. Лочим при открытии, разлочиваем в `AnimatePresence.onExitComplete` —
иначе страница дёргается до окончания exit-анимации. Не «упрощайте» это до `useLockBodyScroll(isOpen)`.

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

**A11y:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby={useId()}`,
`aria-invalid` / `aria-describedby` на полях, `aria-label="Закрыть модальное окно"`.
Закрытие — по `onMouseDown` на оверлее (внутри модалки — `stopPropagation`).
`onTouchMove` на оверлее гасит скролл вне `.modal`.

⚠ Нет закрытия по `Escape` и нет focus-trap / автофокуса (`nameInputRef` объявлен и
привязан, но нигде не используется).

---

## 9. Анимации — используемые паттерны

Библиотека — `motion/react` (кроме `Accordion`, см. §8.5).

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

⚠ `prefers-reduced-motion` нигде не учитывается.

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
- Для работы формы на проде нужен серверный `/api/booking.php` (в репозитории отсутствует).

---

## 12. Известные проблемы и технический долг

Проверено на текущем состоянии кода. Ничего из этого не ломает сборку — `npm run build`
и `npm run lint` проходят чисто.

### Баги / поломанные ссылки

1. **Битый favicon.** `index.html`: `<link rel="icon" href="/rings.svg">`, но файл лежит
   по `/svg/rings.svg`. → 404.
2. **Неопределённая CSS-переменная.** `src/index.css:62` — `border-inline: 1px solid var(--border)`;
   `--border` нигде не объявлена → рамка контейнера не рисуется.
3. **`framer-motion` как неявная зависимость.** `Accordion.tsx:2` импортирует пакет,
   которого нет в `package.json` (только транзитивно через `motion`). Ломается при
   смене менеджера пакетов на строгий (pnpm) или при обновлении `motion`.
   Фикс: `import { motion, AnimatePresence } from 'motion/react'`.
4. **Слайдер отзывов без фолбэка формата** — только `.avif`, см. §8.6.
5. **Пятый отзыв дублирует третий** (`feedback3.avif` дважды в `slides`).

### Доступность

6. **Аккордеон не активируется с клавиатуры** — есть `tabIndex`/`role="button"`/
   `aria-expanded`, но нет `onKeyDown` для Enter/Space.
7. **Модалка**: нет закрытия по `Escape`, нет focus-trap и автофокуса
   (`nameInputRef` объявлен, привязан к инпуту, но не используется).
8. **`prefers-reduced-motion` не поддержан** ни в одной анимации.
9. `index.html` — `lang="en"` при полностью русском контенте.

### Инструментарий

10. **`.tsx` не типизируется и не линтится.** Нет `typescript` и `tsconfig.json`;
    `eslint.config.js` ограничен `files: ['**/*.{js,jsx}']` — то есть **весь прикладной
    код вне проверки линтера**. Отсюда «чистый» `npm run lint`.
11. **Prettier сконфигурирован, но не установлен** и не подключён к npm-скриптам.
12. Тестов нет вообще (при том что `.continue/rules/tests.md` описывает Vitest + RTL).

### SEO / мета

13. Нет `<meta name="description">`, Open Graph, `robots.txt`, `sitemap.xml`,
    структурированных данных. Для лендинга-визитки это существенно.
14. `<title>` — «V.Gogunskiy», без ключевых слов.

### Мёртвый код и мусор

15. `src/App.css` — пустой файл, но импортируется в `App.jsx`.
16. `About.module.scss`: правила `.block::before` / `.block::after` в конце файла —
    класса `block` в `About.tsx` **нет** (там `.content`). Мёртвый CSS.
17. `About.module.scss`: `.exp::before` / `.exp::after` **вложены внутрь `.exp`** →
    компилируются в `.exp .exp::before`, никогда не матчатся. Блики на плашках
    статистики фактически не отображаются.
18. `Accordion`: класс `.divider` объявлен в SCSS, разметка закомментирована;
    в конце файла — большой закомментированный блок адаптива.
19. Закомментированные `linear-gradient(to right, …)` в `::before` почти каждой секции.
20. **Неиспользуемые ассеты** в `public/images/`: `history.avif|png|webp`
    (History использует `histor.*`), `scream1.avif|png|webp`,
    а также `feedback/*.webp` и `feedback/*.PNG` (см. п. 4).
21. Повсеместные `.DS_Store` (в `.gitignore`, но лежат в рабочей копии и в `dist/`).

### Контент

22. Опечатка «**МЕПРОПРИЯТИЯ**» → «МЕРОПРИЯТИЯ» (`Event.tsx`, `.title`).
23. Опечатка «после **чегомы** выходим на созвон» (`Preparation.tsx`, item 2).
24. `Event.tsx`: `styles.icon` продублирован на `<div>`-обёртке и на `<img>`.

### Архитектура

25. `BookingModal` монтируется двумя независимыми инстансами (§5) — при третьей CTA
    нужно поднять состояние.
26. Glassmorphism-блок скопирован ~7 раз (§6.5) — просится в SCSS-миксин.
27. Весь контент захардкожен в компонентах — нет единого места для правок текстов.

---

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
  ⚠ `main.jsx` и `App.jsx` частично без `;` — они из шаблона Vite.
- Именованные экспорты компонентов; стрелочные функции.
- SCSS Modules, `camelCase` в именах классов (`slideInner`, `buttonText`, `closeBtn`).
- Комментарии в коде — на русском.
- Тексты интерфейса — на русском, часто в UPPERCASE через `text-transform: uppercase`.

### Чеклист перед сдачей изменений

```bash
npm run lint     # должен быть exit 0
npm run build    # должен собраться без ошибок
npm run preview  # визуальная проверка
```

Дополнительно проверять вручную (автотестов нет):
- открытие/закрытие обеих модалок бронирования и отсутствие скачка страницы;
- фуллскрин-режим слайдера отзывов, синхронизацию индекса при закрытии;
- работу на узком экране (320–430px) — основной сценарий использования;
- что `--vh` не «прыгает» при скролле на мобильном (адресная строка).

---

## 14. Быстрый указатель «где что менять»

| Задача | Файл |
|---|---|
| Текст любой секции | соответствующий `src/components/*/*.tsx` |
| FAQ-вопросы | `src/components/Preparation/Preparation.tsx` (массив `items`) |
| Отзывы (список слайдов) | `src/components/Feedback/Feedback.tsx` (массив `slides`) |
| Контакты, соцсети, телефон | `src/components/Contacts/Contacts.tsx` |
| Правила валидации формы | `src/components/BookingModal/BookingModal.tsx` (`validateForm`) |
| Endpoint отправки заявки | `src/components/BookingModal/BookingModal.tsx` (`fetch('/api/booking.php')`) |
| Цвета, шрифты, глобальный сброс | `src/index.css` |
| Порядок секций | `src/App.jsx` |
| `<title>`, favicon, preload | `index.html` |
| Фото и иконки | `public/images/`, `public/svg/` |
