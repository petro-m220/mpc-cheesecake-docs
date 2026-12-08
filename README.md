# MaryP's Cheesecake API (MPC) — Портал документации

Интерактивный портал документации для REST API кондитерской студийных чизкейков **MaryP's Cheesecake**, построенный по принципу **Docs-as-Code** на базе Docusaurus 3 и связанный с живым облачным бэкендом на FastAPI.

* 🔗 **Живой сервер API (Swagger UI):** https://mpc-api-server.onrender.com
* 🔗 **Репозиторий бэкенда (FastAPI):** https://github.com/petro-m220/mpc-api-server.git
* 🔗 **Портал документации (Vercel):** *(вставьте ссылку после деплоя на Vercel)*

---

## 🎯 Что реализовано в проекте

1. **Живая интерактивная песочница (Try it out):**
   * Справочник API напрямую подключен к работающему серверу на Render.com. Рекрутер или разработчик может прямо со страниц Docusaurus отправить `GET`-запрос к витрине чизкейков или оформить заказ через `POST /v1/orders` с тестовым токеном `mpc_test_cheesecake_2026`.
2. **Информационная архитектура и DX (Developer Experience):**
   * **Руководства (`docs/guides/`):** Введение, Quickstart за 2 минуты, правила аутентификации и скоупы, жизненный цикл заказа, лучшие практики (идемпотентность, Exponential Backoff, пагинация) и справочник бизнес-ошибок.
   * **Инструменты (`docs/tools/`):** Примеры использования Python / TypeScript SDK, импорт в Postman по прямой ссылке `/openapi.json` и глоссарий предметной области.
   * **API Reference (`openapi/openapi.yaml`):** Автогенерируемый справочник эндпоинтов с обзорной таблицей **API Quick Reference** и переиспользуемыми компонентами (`$ref`).

---

## 📂 Структура проекта

```text
mpc-cheesecake-docs/
├── docs/
│   ├── guides/                  # Концептуальные руководства и туториалы
│   │   ├── intro.md             # Обзор MPC API и Quickstart за 2 минуты
│   │   ├── authentication.md    # Bearer-токены, Scopes и ошибки авторизации
│   │   ├── order-lifecycle.md   # Сквозной сценарий оформления и отмены заказа
│   │   ├── best-practices.md    # Пагинация, Retries и Idempotency-Key
│   │   └── errors-and-limits.md # Коды HTTP, бизнес-ошибки и Rate Limiting
│   ├── tools/                   # Инструменты разработчика
│   │   ├── sdk.md               # Примеры Python / TypeScript SDK и Postman
│   │   └── glossary.md          # Словарь терминов кондитерской платформы и API
│   └── api/                     # Автогенерируемые MDX-страницы из OpenAPI
├── openapi/
│   └── openapi.yaml             # Спецификация REST API (OpenAPI 3.0.3)
├── src/pages/
│   └── index.js                 # Кастомная главная страница портала
├── docusaurus.config.js         # Конфигурация портала и плагина OpenAPI
└── sidebars.js                  # Структура навигации и бокового меню
```

---

## 🛠 Стек и инструменты

* **Генератор документации:** Docusaurus 3 (React, MDX)
* **Спецификация API:** OpenAPI 3.0.3 (YAML)
* **Плагин API Reference:** `docusaurus-plugin-openapi-docs`
* **Бэкенд-песочница:** Python, FastAPI, Uvicorn (развернуто на Render.com)
* **Контроль версий:** Git / GitHub

---

## 🚀 Локальный запуск

1. Установите зависимости:
   ```bash
   npm install
   ```
2. Сгенерируйте страницы справочника из OpenAPI-спецификации:
   ```bash
   npx docusaurus gen-api-docs all
   ```
3. Запустите локальный сервер разработки:
   ```bash
   npm run start
   ```
