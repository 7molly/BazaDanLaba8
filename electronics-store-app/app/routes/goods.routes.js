module.exports = app => {
  const goods = require("../controllers/goods.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * tags:
   *   name: Goods
   *   description: Управление товарами интернет-магазина электроники
   * components:
   *   schemas:
   *     Goods:
   *       type: object
   *       required:
   *         - name
   *         - article
   *         - brand
   *         - groupId
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: "iPhone 16 Pro"
   *         article:
   *           type: string
   *           example: "APL-IP16P-256"
   *         brand:
   *           type: string
   *           example: "Apple"
   *         certificate:
   *           type: integer
   *           nullable: true
   *           example: 10045
   *         warrantyMonths:
   *           type: integer
   *           example: 12
   *         description:
   *           type: string
   *           example: "Флагманский смартфон Apple 256 ГБ"
   *         groupId:
   *           type: integer
   *           example: 2
   *     PagedGoodsResponse:
   *       type: object
   *       properties:
   *         totalItems:
   *           type: integer
   *           example: 3
   *         totalPages:
   *           type: integer
   *           example: 2
   *         currentPage:
   *           type: integer
   *           example: 1
   *         items:
   *           type: array
   *           items:
   *             $ref: '#/components/schemas/Goods'
   */

  /**
   * @swagger
   * /api/goods/paged:
   *   get:
   *     summary: Постраничное получение списка товаров (pager)
   *     tags: [Goods]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *           default: 1
   *         description: Номер страницы
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Размер страницы (количество записей)
   *     responses:
   *       200:
   *         description: Страница списка товаров
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PagedGoodsResponse'
   */
  router.get("/paged", goods.findAllPaged);

  /**
   * @swagger
   * /api/goods/by-brand/{brand}:
   *   get:
   *     summary: Получить все товары заданного бренда
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: brand
   *         required: true
   *         schema:
   *           type: string
   *         description: Название бренда (например, Apple)
   *     responses:
   *       200:
   *         description: Список товаров бренда
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/by-brand/:brand", goods.findByBrand);

  /**
   * @swagger
   * /api/goods/by-group/{groupId}:
   *   get:
   *     summary: Получить все товары заданной категории
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: groupId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор категории товара
   *     responses:
   *       200:
   *         description: Список товаров категории
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/by-group/:groupId", goods.findByGroup);

  /**
   * @swagger
   * /api/goods/warranty/{minMonths}:
   *   get:
   *     summary: Получить товары с гарантией не менее указанного срока (в месяцах)
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: minMonths
   *         required: true
   *         schema:
   *           type: integer
   *         description: Минимальный срок гарантии в месяцах
   *     responses:
   *       200:
   *         description: Список товаров с подходящей гарантией
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/warranty/:minMonths", goods.findByMinWarranty);

  /**
   * @swagger
   * /api/goods/search/{keyword}:
   *   get:
   *     summary: Поиск товаров по части названия
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: keyword
   *         required: true
   *         schema:
   *           type: string
   *         description: Подстрока для поиска в названии товара
   *     responses:
   *       200:
   *         description: Найденные товары
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/search/:keyword", goods.searchByName);

  /**
   * @swagger
   * /api/goods:
   *   post:
   *     summary: Создать новый товар
   *     tags: [Goods]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Созданный товар
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   *       400:
   *         description: Отсутствуют обязательные поля
   */
  router.post("/", goods.create);

  /**
   * @swagger
   * /api/goods:
   *   get:
   *     summary: Получить список всех товаров
   *     tags: [Goods]
   *     parameters:
   *       - in: query
   *         name: name
   *         required: false
   *         schema:
   *           type: string
   *         description: Фильтр по названию товара
   *     responses:
   *       200:
   *         description: Список товаров
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/", goods.findAll);

  /**
   * @swagger
   * /api/goods/{id}:
   *   get:
   *     summary: Получить один товар по идентификатору
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: Идентификатор товара
   *     responses:
   *       200:
   *         description: Объект товара
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   *       404:
   *         description: Товар не найден
   */
  router.get("/:id", goods.findOne);

  /**
   * @swagger
   * /api/goods/{id}:
   *   put:
   *     summary: Обновить товар по идентификатору
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор товара
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Результат обновления товара
   */
  router.put("/:id", goods.update);

  /**
   * @swagger
   * /api/goods/{id}:
   *   delete:
   *     summary: Удалить товар по идентификатору
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор товара
   *     responses:
   *       200:
   *         description: Результат удаления товара
   */
  router.delete("/:id", goods.delete);

  /**
   * @swagger
   * /api/goods:
   *   delete:
   *     summary: Удалить все товары
   *     tags: [Goods]
   *     responses:
   *       200:
   *         description: Количество удалённых товаров
   */
  router.delete("/", goods.deleteAll);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroupname:
   *   get:
   *     summary: Получить название категории товара по идентификатору товара
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор товара
   *     responses:
   *       200:
   *         description: Название категории товара
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name:
   *                   type: string
   *                   example: "Смартфоны и гаджеты"
   */
  router.get("/:id/goodsgroupname", goods.getGoodsGroupName);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroup:
   *   get:
   *     summary: Получить полный объект категории товара по идентификатору товара
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор товара
   *     responses:
   *       200:
   *         description: Объект категории товара
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductGroup'
   *       404:
   *         description: Категория не найдена
   */
  router.get("/:id/goodsgroup", goods.getGoodsGroup);

  app.use("/api/goods", router);
};
