module.exports = app => {
  const productGroups = require("../controllers/productgroup.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: ProductGroups
   *   description: Управление категориями товаров интернет-магазина электроники
   * components:
   *   schemas:
   *     ProductGroup:
   *       type: object
   *       required:
   *         - name
   *       properties:
   *         id:
   *           type: integer
   *           example: 2
   *         name:
   *           type: string
   *           example: "Смартфоны и гаджеты"
   *         description:
   *           type: string
   *           example: "Смартфоны, планшеты и умные часы"
   *         baseProductGroup:
   *           type: integer
   *           nullable: true
   *           example: 1
   */

  /**
   * @swagger
   * /api/productgroups/roots/list:
   *   get:
   *     summary: Получить все корневые категории (без родительской группы)
   *     tags: [ProductGroups]
   *     responses:
   *       200:
   *         description: Список корневых категорий
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/ProductGroup'
   */
  router.get("/roots/list", productGroups.findRootGroups);

  /**
   * @swagger
   * /api/productgroups:
   *   post:
   *     summary: Создать новую категорию товаров
   *     tags: [ProductGroups]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductGroup'
   *     responses:
   *       200:
   *         description: Созданная категория
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductGroup'
   *       400:
   *         description: Не заполнено обязательное поле name
   */
  router.post("/", productGroups.create);

  /**
   * @swagger
   * /api/productgroups:
   *   get:
   *     summary: Получить список всех категорий товаров
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: query
   *         name: name
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по названию категории
   *     responses:
   *       200:
   *         description: Список категорий
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/ProductGroup'
   */
  router.get("/", productGroups.findAll);

  /**
   * @swagger
   * /api/productgroups/{id}:
   *   get:
   *     summary: Получить категорию по идентификатору
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор категории
   *     responses:
   *       200:
   *         description: Объект категории
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductGroup'
   *       404:
   *         description: Категория не найдена
   */
  router.get("/:id", productGroups.findOne);

  /**
   * @swagger
   * /api/productgroups/{id}/subgroups:
   *   get:
   *     summary: Получить дочерние подкатегории для родительской категории
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор родительской категории
   *     responses:
   *       200:
   *         description: Список дочерних подкатегорий
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/ProductGroup'
   */
  router.get("/:id/subgroups", productGroups.findSubGroups);

  /**
   * @swagger
   * /api/productgroups/{id}:
   *   put:
   *     summary: Обновить категорию по идентификатору
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор категории
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductGroup'
   *     responses:
   *       200:
   *         description: Результат обновления категории
   */
  router.put("/:id", productGroups.update);

  /**
   * @swagger
   * /api/productgroups/{id}:
   *   delete:
   *     summary: Удалить категорию по идентификатору
   *     tags: [ProductGroups]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор категории
   *     responses:
   *       200:
   *         description: Результат удаления категории
   */
  router.delete("/:id", productGroups.delete);

  /**
   * @swagger
   * /api/productgroups:
   *   delete:
   *     summary: Удалить все категории
   *     tags: [ProductGroups]
   *     responses:
   *       200:
   *         description: Количество удалённых категорий
   */
  router.delete("/", productGroups.deleteAll);

  app.use("/api/productgroups", router);
};
