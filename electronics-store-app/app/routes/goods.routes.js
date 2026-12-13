module.exports = app => {
  const goods = require("../controllers/goods.controller.js");

  var router = require("express").Router();

  // Custom raw queries (placed before /:id)
  router.get("/by-brand/:brand", goods.findByBrand);
  router.get("/by-group/:groupId", goods.findByGroup);
  router.get("/warranty/:minMonths", goods.findByMinWarranty);
  router.get("/search/:keyword", goods.searchByName);

  // Standard CRUD
  router.post("/", goods.create);
  router.get("/", goods.findAll);
  router.get("/:id", goods.findOne);
  router.put("/:id", goods.update);
  router.delete("/:id", goods.delete);
  router.delete("/", goods.deleteAll);

  // Lab 12: Get product group name & full object for a goods item
  router.get("/:id/goodsgroupname", goods.getGoodsGroupName);
  router.get("/:id/goodsgroup", goods.getGoodsGroup);

  app.use("/api/goods", router);
};
