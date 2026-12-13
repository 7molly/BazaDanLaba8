module.exports = app => {
  const productGroups = require("../controllers/productgroup.controller.js");

  var router = require("express").Router();

  // Custom raw queries
  router.get("/roots/list", productGroups.findRootGroups);

  // Create a new ProductGroup
  router.post("/", productGroups.create);

  // Retrieve all ProductGroups
  router.get("/", productGroups.findAll);

  // Retrieve a single ProductGroup with id
  router.get("/:id", productGroups.findOne);

  // Retrieve subgroups for a ProductGroup
  router.get("/:id/subgroups", productGroups.findSubGroups);

  // Update a ProductGroup with id
  router.put("/:id", productGroups.update);

  // Delete a ProductGroup with id
  router.delete("/:id", productGroups.delete);

  // Delete all ProductGroups
  router.delete("/", productGroups.deleteAll);

  app.use("/api/productgroups", router);
};
