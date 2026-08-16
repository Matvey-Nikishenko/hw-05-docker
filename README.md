# HW-05: Docker

```bash
docker compose up -d --build
```

```text
final     358MB    # multi-stage, node:22-slim, npm ci --omit=dev
single   1.7GB    # одна стадія, node:22, COPY . ., npm install
```

Повний `node:22` тягне Debian з gcc/python/git, а `npm install` лишає typescript/tsx/@types у фінальному шарі; slim і `--omit=dev` це відрізають, у runner потрапляє лише `dist/`.
