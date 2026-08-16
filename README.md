# HW-05: Docker

`main` — базовий Express-сервіс на TypeScript із Лекції 4 (приклад C4 «Router»).
Dockerfile, `.dockerignore` і compose-файли додаються у гілці `hw-05`.

## Запуск

```bash
npm ci
npm run dev      # tsx watch, http://localhost:3000
npm run build    # tsc → dist/
npm start        # node dist/server.js
```

## Ендпойнти

| Метод | Шлях | Відповідь |
|-------|------|-----------|
| GET | `/health` | `200 {"status":"ok",...}` |
| GET | `/api/users` | `200` зі списком; без `Authorization` — `401` |
| GET | `/api/users/:id` | `200` або `404` |
