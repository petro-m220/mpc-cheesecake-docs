---
sidebar_position: 1
title: SDK и клиентские библиотеки
description: Официальные библиотеки для быстрой интеграции с DocFlow API и готовая коллекция для Postman.
---

# SDK и клиентские библиотеки

Чтобы вам не приходилось вручную собирать HTTP-запросы, настраивать заголовки авторизации и обрабатывать повторные попытки при сбоях сети, используйте официальные **SDK (Software Development Kit)**. 

Библиотеки уже содержат встроенную типизацию моделей данных, автоматический механизм `Retries` и удобные методы для всех эндпоинтов.

## Официальные клиенты

| Язык / Платформа | Пакет | Установка |
| :--- | :--- | :--- |
| **Python** (3.8+) | `docflow-sdk` | `pip install docflow-sdk` |
| **Node.js / TypeScript** (18+) | `@docflow/sdk` | `npm install @docflow/sdk` |

---

## Примеры использования

### Python

```python
from docflow import DocFlowClient, DocFlowError

# Инициализация клиента для тестовой среды
client = DocFlowClient(
    api_key="df_test_98a7b6c5d4e3f2a1",
    environment="sandbox"
)

try:
    # Получение списка подписанных документов
    documents = client.documents.list(status="signed", limit=10)
    for doc in documents.data:
        print(f"{doc.id}: {doc.title}")
except DocFlowError as e:
    print(f"Ошибка API [{e.code}]: {e.message}")
```

### Node.js (TypeScript)

```typescript
import { DocFlowClient } from '@docflow/sdk';

const client = new DocFlowClient({
  apiKey: 'df_test_98a7b6c5d4e3f2a1',
  environment: 'sandbox',
});

async function run() {
  const doc = await client.documents.get('doc_01H9X8Y7Z6');
  console.log(`Статус документа: \${doc.status}`);
}

run();
```

---

## Тестирование без кода (Postman)

Если вы хотите протестировать методы API без написания кода, воспользуйтесь готовой коллекцией для Postman:

1. Скачайте файл спецификации OpenAPI (`openapi.yaml`) из репозитория проекта.
2. Откройте **Postman** и нажмите **Import** в левом верхнем углу.
3. Перетащите файл `openapi.yaml` в окно импорта — Postman автоматически создаст коллекцию со всеми методами, параметрами и примерами тел запросов.
4. В настройках коллекции на вкладке **Authorization** выберите тип `Bearer Token` и вставьте ваш ключ `df_test_...`.
