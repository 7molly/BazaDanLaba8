module.exports = (db) => {
  // ProductGroup self-reference (иерархия категорий)
  db.productGroups.belongsTo(db.productGroups, {
    foreignKey: "baseProductGroup",
    as: "parentGroup"
  });
  db.productGroups.hasMany(db.productGroups, {
    foreignKey: "baseProductGroup",
    as: "subGroups"
  });

  // Goods -> ProductGroup (один ко многим)
  db.goods.belongsTo(db.productGroups, {
    foreignKey: "groupId",
    onDelete: "RESTRICT"
  });
  db.productGroups.hasMany(db.goods, {
    foreignKey: "groupId"
  });

  // Orders -> Customer, Pricelist (один ко многим)
  db.orders.belongsTo(db.customers, {
    foreignKey: "customerId",
    onDelete: "RESTRICT"
  });
  db.customers.hasMany(db.orders, {
    foreignKey: "customerId"
  });

  db.orders.belongsTo(db.pricelists, {
    foreignKey: "pricelistId",
    onDelete: "RESTRICT"
  });
  db.pricelists.hasMany(db.orders, {
    foreignKey: "pricelistId"
  });

  // PricelistItem -> Pricelist, Goods (связующая таблица M:N)
  db.pricelistItems.belongsTo(db.pricelists, {
    foreignKey: "pricelistId",
    onDelete: "RESTRICT"
  });
  db.pricelists.hasMany(db.pricelistItems, {
    foreignKey: "pricelistId"
  });

  db.pricelistItems.belongsTo(db.goods, {
    foreignKey: "goodsId",
    onDelete: "RESTRICT"
  });
  db.goods.hasMany(db.pricelistItems, {
    foreignKey: "goodsId"
  });

  // OrderItem -> Orders, Goods (связующая таблица M:N)
  db.orderItems.belongsTo(db.orders, {
    foreignKey: "orderId",
    onDelete: "RESTRICT"
  });
  db.orders.hasMany(db.orderItems, {
    foreignKey: "orderId"
  });

  db.orderItems.belongsTo(db.goods, {
    foreignKey: "goodsId",
    onDelete: "RESTRICT"
  });
  db.goods.hasMany(db.orderItems, {
    foreignKey: "goodsId"
  });
};
