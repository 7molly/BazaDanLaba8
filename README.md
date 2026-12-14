# Electronics Store API (Интернет-магазин электроники)

## 1. Описание проекта

**Electronics Store API** — серверное веб-приложение (REST API) для предметной области _«Интернет-магазин электроники»_, разработанное в рамках цикла лабораторных работ по дисциплине «Базы данных».

Проект демонстрирует взаимодействие приложения на **Node.js + Express** с реляционной СУБД **PostgreSQL 15** через ORM **Sequelize** в контейнеризованной среде **Docker Compose**. База данных состоит из **7 связанных таблиц**:

- `productgroups` — иерархический каталог категорий товаров (самосвязь `base_product_group`);
- `goods` — каталог товаров электроники (бренд, артикул, гарантия, привязка к категории);
- `customers` — зарегистрированные покупатели;
- `pricelists` — прайс-листы с датой действия и статусом активности;
- `pricelistitems` — позиции прайс-листов (цена и скидка конкретного товара);
- `orders` — заказы покупателей;
- `orderitems` — товарные позиции в заказах.

### Схема базы данных

![Схема БД Интернет-магазина электроники](db-schema.png)

---

## 2. Инструкции по установке

### Предварительные требования
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (с поддержкой `docker compose`)
- [Node.js](https://nodejs.org/) v20+ и `npm` (для локальной разработки)
- [Git](https://git-scm.com/)

### Шаги установки и запуска

1. Клонируйте репозиторий:
```bash
git clone https://github.com/7molly/BazaDanLaba8.git
cd BazaDanLaba8
```

2. При необходимости проверьте или отредактируйте переменные окружения в файле `.env` (образец находится в `electronics-store-app/.env.sample`):
```env
POSTGRESDB_USER=postgres
POSTGRESDB_ROOT_PASSWORD=123456
POSTGRESDB_DATABASE=electronics_store_db
POSTGRESDB_LOCAL_PORT=5433
POSTGRESDB_DOCKER_PORT=5432

NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```

3. Соберите и запустите контейнеры PostgreSQL и Node.js:
```bash
docker compose up -d --build
```

4. *(Опционально)* Для локальной установки зависимостей без Docker:
```bash
cd electronics-store-app
npm install
npm start
```

---

## 3. Использование

После запуска `docker compose up -d` сервер доступен по адресу `http://localhost:6868`, а база данных PostgreSQL — на порту `5433`.

### Основные маршруты API

| Ресурс | HTTP-метод и путь | Назначение |
| --- | --- | --- |
| **ProductGroups** | `GET /api/productgroups` | Получить список всех категорий |
| **ProductGroups** | `POST /api/productgroups` | Создать новую категорию |
| **ProductGroups** | `GET /api/productgroups/:id` | Получить категорию по `id` |
| **ProductGroups** | `PUT /api/productgroups/:id` | Обновить категорию |
| **ProductGroups** | `DELETE /api/productgroups/:id` | Удалить категорию по `id` |
| **ProductGroups** | `GET /api/productgroups/:id/subgroups` | Получить дочерние подкатегории |
| **ProductGroups** | `GET /api/productgroups/roots/list` | Получить корневые категории |
| **Goods** | `GET /api/goods` | Получить список всех товаров |
| **Goods** | `GET /api/goods/paged?page=1&size=2` | Постраничная выгрузка товаров (pager) |
| **Goods** | `POST /api/goods` | Создать новый товар |
| **Goods** | `GET /api/goods/:id/goodsgroupname` | Получить название категории товара |
| **Goods** | `GET /api/goods/:id/goodsgroup` | Получить полный объект категории товара |
| **Goods** | `GET /api/goods/by-brand/:brand` | Фильтрация товаров по бренду |
| **Goods** | `GET /api/goods/by-group/:groupId` | Товары указанной категории |
| **Goods** | `GET /api/goods/warranty/:minMonths` | Товары с гарантией не менее `minMonths` мес. |
| **Goods** | `GET /api/goods/search/:keyword` | Поиск товаров по части названия |

### Примеры запросов

Создание категории товаров:
```bash
curl -X POST http://localhost:6868/api/productgroups \
  -H "Content-Type: application/json" \
  -d '{"name":"Смартфоны и гаджеты","description":"Смартфоны, планшеты и умные часы","baseProductGroup":1}'
```

Получение полного объекта категории для товара с `id = 1`:
```bash
curl http://localhost:6868/api/goods/1/goodsgroup
```

Пример ответа (`200 OK`):
```json
{
  "id": 2,
  "name": "Смартфоны и гаджеты",
  "description": "Смартфоны, планшеты и умные часы",
  "baseProductGroup": 1
}
```

Постраничная выгрузка товаров:
```bash
curl "http://localhost:6868/api/goods/paged?page=1&size=2"
```

---

## 4. Вклад (Contributing)

Если вы хотите предложить улучшения или исправления:

1. Сделайте форк репозитория (`Fork`).
2. Создайте новую ветку для вашей задачи: `git checkout -b feature/your-feature`.
3. Внесите изменения и зафиксируйте их: `git commit -m "Add your feature"`.
4. Отправьте ветку в свой репозиторий: `git push origin feature/your-feature`.
5. Создайте **Pull Request** с описанием внесённых изменений.

---

## 5. Документация

- **Интерактивная документация Swagger UI (OpenAPI 3.0):** `http://localhost:6868/api-docs/`
- **Спецификация OpenAPI в формате JSON:** `http://localhost:6868/api-docs.json`
- Официальная документация использованных технологий:
  - [Express.js](https://expressjs.com/)
  - [Sequelize ORM](https://sequelize.org/)
  - [PostgreSQL](https://www.postgresql.org/docs/)
  - [Docker Compose](https://docs.docker.com/compose/)

---

## 6. Лицензия

Проект распространяется под лицензией **ISC** (см. поле `license` в `electronics-store-app/package.json`). Вы можете свободно использовать, изменять и распространять код с указанием авторства.

---

## 7. Контактная информация

- **Автор:** Алиев Тимур, студент группы **И-1-25**
- **Email:** alievtimur181@gmail.com
- **GitHub:** [https://github.com/7molly](https://github.com/7molly)
- **Репозиторий проекта:** [https://github.com/7molly/BazaDanLaba8](https://github.com/7molly/BazaDanLaba8)

---

## 8. Благодарности

Проект создан с использованием открытого программного обеспечения:
- **Node.js** и **Express** — серверная платформа и веб-фреймворк;
- **PostgreSQL** и **Sequelize** — СУБД и ORM для работы с реляционной схемой данных;
- **Docker** и **Docker Compose** — контейнеризация и оркестрация сервисов;
- **Swagger UI Express** и **swagger-jsdoc** — автоматическая генерация OpenAPI 3.0 документации.
