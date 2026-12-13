module.exports = app => {
  const productGroups = require("../controllers/productgroup.controller.js");

  var router = require("express").Router();

  // Create a new ProductGroup
  router.post("/", productGroups.create);

  // Retrieve all ProductGroups
  router.get("/", productGroups.findAll);

  // Retrieve a single ProductGroup with id
  router.get("/:id", productGroups.findOne);

  // Update a ProductGroup with id
  router.put("/:id", productGroups.update);

  // Delete a ProductGroup with id
  router.delete("/:id", productGroups.delete);

  // Delete all ProductGroups
  router.delete("/", productGroups.deleteAll);

  app.use("/api/productgroups", router);
};
