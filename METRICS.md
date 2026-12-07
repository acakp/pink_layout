# Метрики

Измерения выполнены 2026-12-07 в окружении Node.js v26.13.1, npm 12.2.3, Chromium 158 (headless), Lighthouse 13.7.0. Скриншот снят в разрешении 1038×582. Lighthouse запущен с мобильной эмуляцией 412×823, deviceScaleFactor 1.75 и throttling method `simulate`.

## Размер бандла

| Метрика | Значение | Как измерено |
|---|---:|---|
| JS, raw | 262 690 байт | `ls -l dist/assets` после `npm run build` |
| JS, gzip | 82 560 байт | `gzip -c dist/assets/*.js \| wc -c` |
| CSS, raw | 3 453 байт | `ls -l dist/assets` после `npm run build` |
| CSS, gzip | 1 150 байт | `gzip -c dist/assets/*.css \| wc -c` |

## Lighthouse

Production-сборка подавалась через `npm run preview -- --port 4173`. Отчёт сохранён в `metrics/lighthouse-mobile.json`.

| Метрика | Значение | Как измерено |
|---|---:|---|
| Performance | 100 | Lighthouse, mobile |
| Accessibility | 100 | Lighthouse, mobile |
| Best practices | 100 | Lighthouse, mobile |
| SEO | 100 | Lighthouse, mobile |
| FCP | 0.8 с | Lighthouse audit `first-contentful-paint` |
| LCP | 0.8 с | Lighthouse audit `largest-contentful-paint` |
| TBT | 10 мс | Lighthouse audit `total-blocking-time` |
| CLS | 0.024 | Lighthouse audit `cumulative-layout-shift` |

Команды запуска приведены в `PLAN.md`, шаг 9.

## Скриншот

![Главная страница 1038×582](metrics/home-1038.png)

Скриншот снят командой:

```bash
/usr/bin/chromium --headless=new --no-sandbox --hide-scrollbars \
  --window-size=1038,582 --screenshot=metrics/home-1038.png http://localhost:4173
```

## Вывод

Lighthouse показывает 100 баллов во всех четырёх категориях; LCP 0.8 с и CLS 0.024 укладываются в обычные пороги. CSS после сжатия занимает около 1.1 КБ. Основной объём передаваемого кода приходится на JS: 82.6 КБ gzip, что ожидаемо для React и react-router-dom. Скриншот показывает отступы от макета после расширения контейнера на 20%: шапка и иллюстрация шире исходного макета. Для точного совпадения с `docs/layout.png` нужно вернуть ширину контейнера к 928px и повторить замеры.
