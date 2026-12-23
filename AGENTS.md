# AGENTS.md — Руководство по проекту

**Стек:** Astro 7, React 19, Redact (`@tanstack/redact`), HeroUI v3, Tailwind CSS v4, TypeScript strict (закреплён на 6.x), Biome, Playwright, Bun

---

## 🎯 Правила HeroUI v3 (КРИТИЧНО)

### ❌ НИКОГДА (паттерны v2)
```tsx
// Провайдер в v3 не нужен
// import { HeroUIProvider } from "@heroui/react";
// import { motion } from "framer-motion";  // ❌ НЕ используется — вместо него GSAP

<HeroUIProvider>
  <Card title="Product" description="A great product" />
</HeroUIProvider>;
```

### ✅ ВСЕГДА (паттерны v3)
```tsx
// Без провайдера, составные компоненты
import { Card } from "@heroui/react";

<Card>
  <Card.Header>
    <Card.Title>Product</Card.Title>
    <Card.Description>A great product</Card.Description>
  </Card.Header>
  <Card.Content>Content here</Card.Content>
</Card>
```

| Возможность | v2 (НЕ использовать) | v3 (ИСПОЛЬЗОВАТЬ) |
|---------|-----------------|---------------|
| Провайдер | `<HeroUIProvider>` обязателен | **Не нужен** |
| Анимации | `framer-motion` | **GSAP** (свои) / на базе CSS |
| API компонента | Плоские пропсы `<Card title="x">` | Составные `<Card><Card.Header>` |
| Button compound | `<Button><Button.Text/>` (не существует) | Только `Button` / `Button.Root`; контент — `<span>`/иконки |
| Стилизация | Tailwind v3 + `@heroui/theme` | Tailwind v4 + `@heroui/styles` |
| Пакеты | `@heroui/system`, `@heroui/theme` | `@heroui/react`, `@heroui/styles` |

### Проверка API (источник истины)
- **Сначала HeroUI MCP** (сервер `heroui-react`, в OpenCode — `tools["heroui-react"]`): `list_components` → `get_component_docs` для анатомии/пропсов, `get_component_source_styles` для CSS-вариантов `@heroui/styles`, `get_theme_variables` для токенов темы. Доки идут с `mcp-api.heroui.com` и соответствуют нашей версии (v3.2.9) — но `.Root`-экспорты в них не описаны, поэтому см. следующий пункт.
- Реальный API смотрите в `node_modules/@heroui/react/dist/components/*/index.d.ts`.
- Не используйте выдуманные субкомпоненты (`Button.Text`, `Button.Spinner` и т.п.) — их нет в v3.
- Compound-компоненты: `Card.*`, `Button.Root`, `Dropdown.*`, `Modal.*` и др. — проверяйте по `.d.ts`.
- `Spinner` — отдельный компонент (`import { Spinner } from "@heroui/react"`), а не `Button.Spinner`.

### Базовые принципы
- **Семантические варианты** (`primary`, `secondary`, `tertiary`, `danger`, `ghost`, `outline`) вместо визуальных описаний
- **Композиция важнее конфигурации** (составные компоненты)
- **Темизация на CSS-переменных** в пространстве `oklch`
- **BEM-именование** для предсказуемых стилей
- **Используйте `onPress`, а не `onClick`** — для доступности

### Проверка установки
- Redact: `@tanstack/redact` — клиентский рантайм, подключается в `astro.config.mjs` через `redact({ environments: ["client"] })` (подробнее — «Клиентский рантайм (Redact)»).
```bash
# Уже в package.json:
# "astro": "7.5.3", "@astrojs/react": "7.1.11"
# "@tanstack/redact": "^0.4.0"  # redact({ environments: ["client"] }) в astro.config.mjs
# "@heroui/react": "^3.2.9"
# "@heroui/styles": "^3.2.9"
# "tailwindcss": "^4.3.5", "@tailwindcss/vite": "^4.3.5"
```

```css
/* src/styles/global.css — ПРАВИЛЬНЫЙ ПОРЯДОК */
@import "tailwindcss";
@import "@heroui/styles";

@theme inline {
  --font-sans: var(--font-manrope);
  --font-heading: var(--font-sora);
}
```

---

## 🏗️ Паттерны композиции

### Архитектурные правила (ВЫСОКИЙ приоритет)

#### `architecture-avoid-boolean-props`
```tsx
// ❌ ПЛОХО — булевых пропсов становится слишком много
<Button isLoading isDisabled isFullWidth variant="primary" size="lg" />

// ✅ ХОРОШО — композиция
// ВАЖНО: у Button в @heroui/react есть только Button (и Button.Root).
// Вложенных Button.Text/Button.Spinner нет — используйте <span>/иконки.
<Button>
  <span>Submit</span>
</Button>
// или
<Button.Root>Submit</Button.Root>
```

#### `architecture-compound-components`
```tsx
// ✅ Составной паттерн с общим контекстом
const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="card">{children}</div>
);
Card.Header = ({ children }) => <div className="card-header">{children}</div>;
Card.Title = ({ children }) => <h3 className="card-title">{children}</h3>;
Card.Description = ({ children }) => <p className="card-desc">{children}</p>;
Card.Content = ({ children }) => <div className="card-content">{children}</div>;
Card.Footer = ({ children }) => <div className="card-footer">{children}</div>;

// Использование
<Card>
  <Card.Header>
    <Card.Title>Title</Card.Title>
    <Card.Description>Desc</Card.Description>
  </Card.Header>
  <Card.Content>Body</Card.Content>
</Card>
```

### Управление состоянием (СРЕДНИЙ приоритет)

#### `state-decouple-implementation`
```tsx
// Провайдер — ЕДИНСТВЕННОЕ место, которое знает, как хранится состояние
const FormProvider = ({ children }: { children: React.ReactNode }) => {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  // ... реализация скрыта

  return (
    <FormContext.Provider value={{ values, setValues, errors, setErrors }}>
      {children}
    </FormContext.Provider>
  );
};
```

#### `state-context-interface`
```tsx
// Универсальный интерфейс для внедрения зависимостей
interface FormContextValue<T> {
  values: T;
  setValues: (v: T | ((prev: T) => T)) => void;
  errors: Partial<Record<keyof T, string>>;
  setErrors: (e: Partial<Record<keyof T, string>>) => void;
  validate: () => boolean;
}
```

#### `state-lift-state`
```tsx
// Поднятие состояния в провайдер для доступа между «островами»
<TabsProvider defaultValue="tab1">
  <Tabs.List>
    <Tabs.Trigger value="tab1">Tab 1</Tabs.Trigger>
    <Tabs.Trigger value="tab2">Tab 2</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="tab1">Content 1</Tabs.Content>
  <Tabs.Content value="tab2">Content 2</Tabs.Content>
</TabsProvider>
```

### Паттерны реализации (СРЕДНИЙ приоритет)

#### `patterns-explicit-variants`
```tsx
// ❌ ПЛОХО — булевы режимы
<Card isFeatured isCompact isBordered />

// ✅ ХОРОШО — явные варианты компонента
<Card variant="featured" size="compact" bordered />
// или отдельные компоненты
<FeaturedCard />
<CompactCard />
<BorderedCard />
```

#### `patterns-children-over-render-props`
```tsx
// ❌ ПЛОХО — render props
<DataTable renderRow={row => <CustomRow data={row} />} />

// ✅ ХОРОШО — композиция через children
<DataTable>
  <DataTable.Row>
    <DataTable.Cell>Cell 1</DataTable.Cell>
  </DataTable.Row>
</DataTable>
```

### API React 19 (СРЕДНИЙ приоритет) — в проекте React 19

#### `react19-no-forwardref`
```tsx
// ❌ ПЛОХО — forwardRef
const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  return <input ref={ref} {...props} />;
});

// ✅ ХОРОШО — ref как проп (React 19)
const Input = ({ ref, ...props }: InputProps & { ref?: Ref<HTMLInputElement> }) => {
  return <input ref={ref} {...props} />;
};

// ✅ ХОРОШО — use() вместо useContext()
const value = use(Context); // а не useContext()
```

---

## 🎨 Принципы дизайна интерфейса

### Дизайн-мышление
1. **Назначение** — какую задачу решает? Кто использует?
2. **Тон** — выберите крайность: брутальный минимализм, максимализм, ретро-футуризм, органика, люкс, игривость, редакционный стиль, брутализм, ар-деко, мягкость, индустриальность
3. **Ограничения** — фреймворк, производительность, доступность
4. **Отличие** — одна незабывающая деталь

### Эстетические ориентиры

| Аспект | Рекомендация |
|--------|-----------|
| **Типографика** | Избегайте Inter/Roboto/Arial. Характерный дисплейный + утончённый основной шрифт. Сейчас: Manrope + Sora ✓ |
| **Цвет** | Единая палитра на CSS-переменных. Доминирующий цвет + резкие акценты. Без робких/нерешительных палитр. |
| **Движение** | **GSAP** — для сложной анимации (скролл, таймлайны, FLIP). CSS в первую очередь — для простых переходов. Один оркестрованный вход на страницу лучше разбросанных микровзаимодействий. Сюрпризы на скролле/hover. |
| **Пространство** | Асимметрия, наложение, диагональный поток, ломка сетки, щедрое пространство ЛИБО контролируемая плотность. |
| **Фоны** | Атмосфера/глубина: градиентные сетки, шум, геометрические паттерны, слои прозрачности, тени, границы, зерно. |

### ❌ НИКОГДА (типичная «ИИ»-эстетика)
- Затасканные шрифты (Inter, Roboto, Space Grotesk, Arial)
- Клише «фиолетовый градиент на белом»
- Предсказуемые лейауты
- Шаблонные компоненты без контекста

---

## 📋 Правила, специфичные для проекта

### Astro-острова
- Секции и блоки без клиентской логики держать в `.astro`, а не в React только ради разметки — меньше клиентского JS и быстрее страница.

### Структура компонентов
```
src/components/
├── ui/                    # Переиспользуемые обёртки HeroUI
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Form.tsx
│   └── index.ts
├── landing/
│   ├── sections/          # Секции страницы (Hero, Products и т.д.)
│   ├── Header.tsx
│   ├── HeaderNav.tsx      # ✅ Исправить: использовать HeroUI Dropdown
│   ├── ThemeToggle.tsx    # ✅ Исправить: реализовать переключение темы
│   └── ...
└── layout/
    └── Layout.astro
```

### Разделение данных
```ts
// src/data/forms.ts, products.ts, features.ts и т.д.
export const contactFormFields = [
  { name: "firstName", label: "First name", required: true },
  { name: "lastName", label: "Last name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "message", label: "Message", type: "textarea", required: true, minLength: 10 },
];
```

### TypeScript
- Strict mode ✓
- `verbatimModuleSyntax` ✓
- Path aliases `@/*` ✓
- No `any`, явные интерфейсы для всех данных
- TS закреплён на **6.x**: нативный TS 7 пока несовместим с `astro check` (`@astrojs/language-server`) — не поднимать до 7 без поддержки в Astro (`withastro/roadmap#1321`)

### Tailwind CSS v4
- Используйте `@theme inline` для токенов дизайна
- CSS-переменные для шрифтов/цветов
- Без `@apply` в стилях компонентов (используйте утилиты)

### Biome
- Indent: tabs
- Line width: 100
- Quotes: double
- Trailing commas: all
- Semicolons: asNeeded
- Organize imports: on

### Клиентский рантайм (Redact)
- Клиентская гидратация React-островов идёт через `@tanstack/redact` (`redact({ environments: ["client"] })` в `astro.config.mjs`), а не через стандартный клиентский React DOM. Серверный рендер остаётся на React.
- Плагин `redactReactIdentifierStrategy` в `astro.config.mjs` принудительно задаёт `identifierStrategy: "react"` в точке гидратации Astro — это нужно для совпадения `useId` между SSR и клиентом. Не удалять и не менять без проверки гидратации.
- Redact не выставляет `__reactFiber$`/`__reactProps$` на DOM-узлах — не завязывать код и тесты на внутренние ключи React; для ожидания гидратации использовать `waitForHydration` из `tests/e2e/helpers.ts`.

### Тестирование (Playwright)
- Тесты: `tests/e2e/` (`home`, `navigation`, `contact`, `cta`, `a11y`), конфиг — `playwright.config.ts`. Форматтер и линтер Biome уже покрывают `./tests` и конфиг.
- Команды:
  - `bun run test:e2e` — сборка + `astro preview` на `127.0.0.1:4321` + Chromium + все E2E;
  - `bun run test:e2e:ui` — UI Mode;
  - `bun run test:e2e:report` — HTML-отчёт.
- **Гидратация:** для `client:visible`-островов ждать снятия атрибута `ssr` у `astro-island` через `waitForHydration` из `tests/e2e/helpers.ts` — см. раздел «Клиентский рантайм (Redact)».
- **Версии:** `@playwright/test` и `playwright-core` закреплены на `1.56.0` (macOS 12, Chromium `1194`) — не обновлять без проверки совместимости. При отсутствии браузера: `bunx playwright install chromium`.
- **A11y:** `a11y.spec.ts` гоняет axe-core на `/` и `/404`; правило `color-contrast` отключено из-за текущей палитры (`text-gray-400`, `text-gray-300`) — см. `notes/todo.md`.
- **Husky:** `pre-commit` — `lint` + `typecheck`; `pre-push` — `test:e2e`. Обходить (`--no-verify`) только осознанно.
- Тестовые селекторы должны опираться на доступные роли/лейблы и существующие `id` секций; новые интерактивные формы и якоря сопровождать E2E-тестами.

---

## ✅ Критерии готовности

- [ ] Строгий TypeScript: нет ошибок (`bunx astro check`)
- [ ] Biome: нет ошибок линтера (`bun run lint`)
- [ ] Сборка проходит (`bun run build`)
- [ ] Доступность: axe-core — 0 критичных/высоких
- [ ] Используются паттерны HeroUI v3 (составные компоненты, семантические варианты, `onPress`)
- [ ] Применяются паттерны композиции (нет размножения булевых пропсов)
- [ ] Дизайн: характерный, не типовая «ИИ»-эстетика
- [ ] E2E проходят (`bun run test:e2e`)

---

## 🎬 Руководство по анимациям GSAP

**Пакеты:** `gsap` + `@gsap/react` (совместимы с React 19)

### Скиллы GSAP

В OpenCode установлены официальные скиллы GSAP в `~/.agents/skills/` (репозиторий `greensock/gsap-skills`). Активируются через `skill://`:

| Скилл | Когда использовать |
|-------|-------------------|
| `gsap-core` | Базовый API: `gsap.to/from/fromTo`, easing, stagger, `matchMedia` |
| `gsap-timeline` | Последовательности, `gsap.timeline()`, position parameter |
| `gsap-scrolltrigger` | Скролл-анимации, pin, scrub, parallax |
| `gsap-plugins` | Flip, Draggable, ScrollTo, SplitText, CustomEase и др. |
| `gsap-react` | `useGSAP`, cleanup, React 19 |
| `gsap-frameworks` | Vue/Svelte (для проекта не актуально) |
| `gsap-performance` | 60fps, transforms, батчинг |
| `gsap-utils` | `clamp`, `mapRange`, `snap`, `toArray` и др. |

Перед написанием GSAP-кода загрузить нужный скилл через `skill://gsap-*`. Повторная установка: `npx skills add https://github.com/greensock/gsap-skills`. MCP-сервера для GSAP нет — скиллы его заменяют.

### Установка
```bash
bun add gsap @gsap/react
```

### Базовые принципы

| Принцип | Описание |
|-----------|-------------|
| **CSS в первую очередь** | Простые переходы (hover, focus, появление/исчезновение) — Tailwind `transition-*`, токены `@theme` |
| **GSAP для сложного** | Scroll-триггеры, таймлайны, FLIP, морфинг, stagger, привязка к скроллу |
| **Производительность** | `gsap.config({ force3D: true, autoSleep: 60 })` |
| **Доступность** | Уважайте `prefers-reduced-motion` — `gsap.globalTimeline.timeScale(0)` |

### CSS-паттерн по умолчанию: `@theme` + `animate-*` (текущий паттерн проекта)

Одноразовые входы и ambient-анимации секций — через токены темы, без JS. Живой пример — @theme-блок «Hero Section : Motion elements» в `src/styles/global.css`:

```css
@theme {
	--motion-duration-enter: 0.8s;
	--motion-ease-enter: cubic-bezier(0.22, 1, 0.36, 1);
	/* Задержка зашита в shorthand: плавный отложенный старт */
	--animate-hero-lead: enter-rise var(--motion-duration-enter) var(--motion-ease-enter) 190ms backwards;

	/* Keyframes внутри @theme — tree-shaking неиспользуемых */
	@keyframes enter-rise {
		from { opacity: 0; transform: translateY(0.9rem); }
		to { opacity: 1; transform: translateY(0); }
	}
}
```

```tsx
<p className="motion-safe:animate-hero-lead">
	{/* гейт reduce-motion объявлен в точке применения */}
</p>
```

| Правило | Причина |
|-----------|-------------|
| **Имя токена = слот разметки** (`hero-heading`, `hero-cta`) | Токен генерирует утилиту с этим именем — в JSX читается «кто анимируется»; позиционные суффиксы (`d1`/`d2`) не информативны |
| **Задержка — в shorthand токена** | Утилиты `animation-delay` в Tailwind нет; `delay-*` компилируется в `transition-delay` |
| **`motion-safe:` на всех анимациях** | Гейт `prefers-reduced-motion` (+ runtime-флаг HeroUI `data-reduce-motion`); базовое состояние — видимое |
| **`fill-mode: backwards` в токене** | При reduce анимация не идёт → контент просто виден; `both` оставил бы элемент `opacity: 0` |
| **Keyframe описывает движение, токен — «кому»** | `breathe` переиспользуем, токен привязывает его к слоту |
| **Вынос в отдельный файл — только `@import "./motion/hero.css";` внутри `global.css`** | Tailwind компилирует граф от entry; отдельный импорт в `Layout.astro`/TSX рвёт граф — утилиты молча не генерируются |

GSAP подключать при реальной потребности в scroll-эффектах, таймлайнах, FLIP.

### Интеграция с React 19

```tsx
// src/components/ui/Animated.tsx
"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ✅ ХОРОШО: useGSAP сам очищает при размонтировании (React 19)
export function FadeInUp({ children, delay = 0, ...props }: { children: React.ReactNode; delay?: number } & React.HTMLAttributes<HTMLElement>) {
  const ref = useGSAP((context) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    context.safe(() => {
      gsap.from(context.safeSelector(), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: context.safeSelector(),
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);

  return <div ref={ref} {...props}>{children}</div>;
}
```

### Паттерны ScrollTrigger

```tsx
// Последовательное появление при скролле
useGSAP(() => {
  gsap.from(".stagger-item", {
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".stagger-container",
      start: "top 80%",
    },
  });
}, []);

// Фиксация секции при анимации внутреннего контента
useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".pin-section",
      start: "top top",
      end: "+=200%",
      pin: true,
      scrub: 1,
    },
  });

  tl.to(".element-1", { y: -100, opacity: 0 })
    .to(".element-2", { scale: 1.2 }, "<")
    .to(".element-3", { rotation: 360 }, "<");
}, []);
```

### FLIP-анимации (переходы лейаута)

```tsx
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);

// Анимация между состояниями лейаута (напр. сетка ↔ список, переупорядочивание)
function reorderItems(newOrder: Item[]) {
  const state = Flip.getState(".flip-item");

  // Обновляем состояние React (меняется DOM)
  setItems(newOrder);

  // Следующий кадр: анимируем от предыдущего состояния
  requestAnimationFrame(() => {
    Flip.from(state, {
      duration: 0.5,
      ease: "power2.inOut",
      stagger: 0.05,
      absolute: true, // для flex/grid-переупорядочивания
    });
  });
}
```

### Таймлайны сложных последовательностей

```tsx
// Последовательность загрузки Hero
useGSAP(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(".hero-title", { y: 50, opacity: 0, duration: 1 })
    .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
    .from(".hero-cta", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4")
    .from(".hero-visual", { scale: 0.95, opacity: 0, duration: 1 }, "-=0.8");
}, []);
```

### GSAP + компоненты HeroUI

```tsx
// Анимация открытия/закрытия модалки/шторки HeroUI
import { Modal } from "@heroui/react";
import { useGSAP } from "@gsap/react";

function AnimatedModal({ isOpen, onClose, children }) {
  const modalRef = useGSAP((context) => {
    if (!isOpen) return;

    context.safe(() => {
      gsap.from(context.safeSelector(".modal-content"), {
        scale: 0.95,
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
      });
      gsap.from(context.safeSelector(".modal-overlay"), {
        opacity: 0,
        duration: 0.2,
      });
    });
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div ref={modalRef} className="modal-content">
        {children}
      </div>
    </Modal>
  );
}
```

### Учёт prefers-reduced-motion

```tsx
// src/hooks/useReducedMotion.ts
import { useEffect, useState } from "react";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  return reduced;
}

// Использование
function AnimatedComponent() {
  const reduced = useReducedMotion();

  useGSAP(() => {
    if (reduced) return; // Пропускаем все GSAP-анимации
    // ... код анимации
  }, [reduced]);
}
```

### Чек-лист производительности

- [ ] Регистрируйте плагины один раз: `gsap.registerPlugin(ScrollTrigger, Flip, Draggable)`
- [ ] Используйте `context.safe()` + `context.safeSelector()` в `useGSAP` для автоочистки
- [ ] Уничтожайте ScrollTrigger при размонтировании (авто с `useGSAP`)
- [ ] Группируйте чтение/запись DOM: `gsap.set()` / `gsap.to()` не в циклах
- [ ] `will-change: transform, opacity` на анимируемых элементах (CSS)
- [ ] Не анимируйте `width`/`height`/`top`/`left` — используйте `transform`

### package.json
```json
{
  "dependencies": {
    "gsap": "^3.12.5",
    "@gsap/react": "^2.1.1"
  }
}
```

---

## 🔗 Полезные ссылки

- Документация HeroUI v3: `https://heroui.com/docs/react/components/{component}.mdx`
- Документация Tailwind v4: `https://tailwindcss.com/docs`
- Документация GSAP: `https://gsap.com/docs/v3/`
- GSAP React: `https://gsap.com/docs/v3/Plugins/ScrollTrigger/`
- GSAP-скиллы: `skill://gsap-core`, `skill://gsap-timeline`, `skill://gsap-scrolltrigger`, `skill://gsap-plugins`, `skill://gsap-react`, `skill://gsap-performance`, `skill://gsap-utils`
- Паттерны Vercel/React: этот файл + `skill://vercel-composition-patterns`
- Веб-рекомендации: `skill://web-design-guidelines` (вызов: «review my UI»)
- Руководство по апгрейду Astro: `https://docs.astro.build/en/guides/upgrade-to/v7/`
