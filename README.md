# webdev-pr8-nestjs-relations

Практична робота №8 — «Моделювання зв'язків між сутностями та керування міграціями».

Варіант 1 — Електроніка та гаджети.

Виконала: Бецанич Тетяна.

## Мета роботи

Навчитися описувати зв'язки між сутностями в TypeORM (One-to-Many, Many-to-Many), налаштовувати `onDelete` і `cascade`, а також керувати схемою бази даних через міграції (`migration:generate`, `migration:run`, `migration:revert`).

## Структура проєкту

```
store-relations/
├── docker-compose.yml
├── requests.http
├── package.json
└── src/
    ├── main.ts
    ├── app.module.ts
    ├── database/
    │   ├── data-source.ts
    │   └── migrations/
    ├── brands/
    │   ├── entities/brand.entity.ts
    │   ├── dto/create-brand.dto.ts
    │   ├── brands.controller.ts
    │   ├── brands.service.ts
    │   └── brands.module.ts
    └── gadgets/
        ├── entities/
        │   ├── gadget.entity.ts
        │   └── feature.entity.ts
        ├── dto/
        ├── gadgets.controller.ts
        ├── gadgets.service.ts
        └── gadgets.module.ts
```

## Що реалізовано

- Рівень 1: `DataSource` для TypeORM CLI, `synchronize: false`, сутність `BrandEntity` і зв'язок Gadget → Brand (`@ManyToOne` / `@OneToMany`, `onDelete: 'SET NULL'`), початкова міграція `InitSchema`.
- Рівень 2: сутність `FeatureEntity` і зв'язок Many-to-Many між товарами й особливостями (`@JoinTable`, `cascade: true`), міграція `AddFeatures`, її відкат і повторне застосування, фільтрація товарів за особливістю через `QueryBuilder` (`GET /gadgets?feature=5G`).

## Вимоги

- Node.js 18+
- NPM
- Docker Desktop

У `docker-compose.yml` контейнер доступний на порту 5433, бо порт 5432 на комп'ютері вже зайнятий локальним PostgreSQL.

## Запуск

```
docker compose up -d
npm install
npm run migration:run
npm run start:dev
```

Запити для перевірки знаходяться у файлі `requests.http`.

## Результат

### Docker-контейнер

![docker](screenshots/01-docker-ps.png)

### Міграції в базі даних

![migrations](screenshots/02-migrations-table.png)

### Структура таблиці gadgets (зв'язок з brands)

![gadgets](screenshots/03-gadgets-structure.png)

### Міграція AddFeatures

![add-features](screenshots/04-add-features.png)

### Відкат міграції

![revert](screenshots/05-revert.png)

### Повторне застосування міграції

![run-again](screenshots/06-run-again.png)

### Запуск застосунку

![start](screenshots/07-start-log.png)

### Створення товару з брендом і особливостями

![create](screenshots/08-create-gadget.png)

### Товар з вкладеним брендом

![by-id](screenshots/09-gadget-by-id.png)

### Фільтрація за особливістю

![filter](screenshots/10-filter-feature.png)

### Список товарів

![list](screenshots/11-list.png)
