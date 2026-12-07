![Макет страницы](metrics/photo.png)

## Требования

- Node.js 20+
- npm

## Запуск

```bash
npm install
npm run dev
```

Dev-сервер открывается по адресу http://localhost:5173.

## Команды

- `npm run dev` - запуск dev-сервера
- `npm run build` - production-сборка в `dist/`
- `npm run preview` - просмотр production-сборки
- `npm run lint` - проверка ESLint
- `npm test` - запуск тестов Vitest


## Метрики

## Размер бандла

| Метрика   |     Значение | Как измерено                              |
| --------- | -----------: | ----------------------------------------- |
| JS, raw   | 262 690 байт | `ls -l dist/assets` после `npm run build` |
| JS, gzip  |  82 560 байт | `gzip -c dist/assets/*.js \| wc -c`       |
| CSS, raw  |   3 453 байт | `ls -l dist/assets` после `npm run build` |
| CSS, gzip |   1 150 байт | `gzip -c dist/assets/*.css \| wc -c`      |

## Lighthouse

Production-сборка подавалась через `npm run preview -- --port 4173`. Отчёт сохранён в `metrics/lighthouse-mobile.json`.

| Метрика        | Значение | Как измерено                                |
| -------------- | -------: | ------------------------------------------- |
| Performance    |      100 | Lighthouse, mobile                          |
| Accessibility  |      100 | Lighthouse, mobile                          |
| Best practices |      100 | Lighthouse, mobile                          |
| SEO            |      100 | Lighthouse, mobile                          |
| FCP            |    0.8 с | Lighthouse audit `first-contentful-paint`   |
| LCP            |    0.8 с | Lighthouse audit `largest-contentful-paint` |
| TBT            |    10 мс | Lighthouse audit `total-blocking-time`      |
| CLS            |    0.024 | Lighthouse audit `cumulative-layout-shift`  |

## Вывод

Lighthouse показывает 100 баллов во всех четырёх категориях; LCP 0.8 с и CLS 0.024 укладываются в обычные пороги. CSS после сжатия занимает около 1.1 КБ.
