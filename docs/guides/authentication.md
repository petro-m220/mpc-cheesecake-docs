---
sidebar_position: 2
title: Аутентификация
description: Правила авторизации запросов с помощью Bearer-токенов и уровни доступа к MPC API.
---

# Аутентификация

Все запросы к **MaryP's Cheesecake API (MPC)** требуют аутентификации с помощью персональных API-ключей (Bearer-токенов). Ключи определяют среду выполнения и набор разрешенных операций.

## Тестовый ключ песочницы

Для тестирования интеграции и отправки запросов через интерактивный справочник используйте публичный ключ песочницы:

```text
mpc_test_cheesecake_2026
```

:::info Префиксы ключей
* `mpc_test_...` — ключ для **Песочницы (Sandbox)**. Заказы не передаются на реальную кухню, оплата не списывается.
* `mpc_live_...` — ключ для **Боевой среды (Production)**.
:::

## Передача токена в запросе

Передавайте API-ключ в HTTP-заголовке `Authorization` с использованием схемы `Bearer`:

```http
Authorization: Bearer mpc_test_cheesecake_2026
```

Пример запроса с использованием Python (`requests`):

```python
import requests

url = "https://mpc-api-server.onrender.com"
headers = {
    "Authorization": "Bearer mpc_test_cheesecake_2026",
    "Accept": "application/json"
}

response = requests.get(url, headers=headers)
print(response.status_code, response.json())
```

## Права доступа (Scopes)

| Право (Scope) | Описание | Разрешенные методы |
| :--- | :--- | :--- |
| `menu:read` | Чтение каталога десертов, состава и цен | `GET /v1/cheesecakes`, `GET /v1/cheesecakes/{id}` |
| `orders:read` | Просмотр статусов оформленных заказов | `GET /v1/orders/{id}` |
| `orders:write` | Оформление и отмена заказов | `POST /v1/orders`, `POST /v1/orders/{id}/cancel` |

## Ошибки аутентификации

Если токен отсутствует или передан неверно, API вернет статус **`401 Unauthorized`**:

```json
{
  "detail": {
    "code": "ERR_INVALID_TOKEN",
    "message": "Неверный или отсутствующий API-ключ. Используйте тестовый токен: mpc_test_cheesecake_2026"
  }
}
```

## Связанные разделы

* [Введение и быстрый старт](./intro.md)
* [Тестирование в Postman](./postman-testing.md)
* [Оформление и жизненный цикл заказа](./order-lifecycle.md)
