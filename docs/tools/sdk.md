---
sidebar_position: 1
title: SDK и клиентские библиотеки
description: Официальные клиенты для быстрой интеграции с MPC API и импорт спецификации в Postman.
---

# SDK и клиентские библиотеки

Для быстрой интеграции каталога и приема заказов на сайт или в мобильное приложение используйте официальные **SDK (Software Development Kit)**. Библиотеки берут на себя авторизацию, типизацию моделей десертов и повторные попытки при сбоях сети.

## Официальные клиенты

| Язык / Платформа | Пакет | Установка |
| :--- | :--- | :--- |
| **Python** (3.8+) | `mpc-cheesecake-sdk` | `pip install mpc-cheesecake-sdk` |
| **Node.js / TypeScript** (18+) | `@maryp-cheesecake/sdk` | `npm install @maryp-cheesecake/sdk` |

## Примеры использования

### Python

```python
from mpc_sdk import CheesecakeClient, MPCError

client = CheesecakeClient(
    api_key="mpc_test_cheesecake_2026",
    base_url="  https://mpc-api-server.onrender.com"
)

try:
    # Получаем все ореховые чизкейки в наличии
    menu = client.cheesecakes.list(flavor="nutty")
    for cake in menu.data:
        print(f"{cake.name} ({cake.weight_grams} г) — {cake.price_rub} руб.")
except MPCError as e:
    print(f"Ошибка API [{e.code}]: {e.message}")
```

### TypeScript

```typescript
import { CheesecakeClient } from '@maryp-cheesecake/sdk';

const client = new CheesecakeClient({
  apiKey: 'mpc_test_cheesecake_2026',
  baseUrl: 'https://mpc-api-server.onrender.com',
});

async function checkOrder() {
  const order = await client.orders.get('ord_demo_new');
  console.log(`Статус заказа: ${order.status}`);
}

checkOrder();
```

---

## Тестирование в Postman (в 1 клик)

Поскольку сервер **MPC API** работает на базе FastAPI, он автоматически отдает актуальную OpenAPI-спецификацию по прямой ссылке:

1. Откройте **Postman** и нажмите **Import** в левом верхнем углу.
2. Вставьте ссылку на спецификацию облачного сервера:
   ```text
   https://mpc-api-server.onrender.com/openapi.json
   ```
3. Postman автоматически создаст коллекцию со всеми 5 методами и примерами тел запросов.
4. На вкладке **Authorization** всей коллекции выберите тип `Bearer Token` и вставьте `mpc_test_cheesecake_2026`.
