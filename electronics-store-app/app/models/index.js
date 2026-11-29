const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.productGroups = require("./product-group.model.js")(sequelize, Sequelize);
db.goods = require("./goods.model.js")(sequelize, Sequelize);
db.customers = require("./customer.model.js")(sequelize, Sequelize);
db.pricelists = require("./pricelist.model.js")(sequelize, Sequelize);
db.orders = require("./order.model.js")(sequelize, Sequelize);
db.pricelistItems = require("./pricelist-item.model.js")(sequelize, Sequelize);
db.orderItems = require("./order-item.model.js")(sequelize, Sequelize);

// Ассоциации (внешние ключи)
db.goods.belongsTo(db.productGroups, { foreignKey: "groupId", onDelete: "RESTRICT" });
db.productGroups.hasMany(db.goods, { foreignKey: "groupId" });

db.orders.belongsTo(db.customers, { foreignKey: "customerId", onDelete: "RESTRICT" });
db.customers.hasMany(db.orders, { foreignKey: "customerId" });

db.orders.belongsTo(db.pricelists, { foreignKey: "pricelistId", onDelete: "RESTRICT" });
db.pricelists.hasMany(db.orders, { foreignKey: "pricelistId" });

db.pricelistItems.belongsTo(db.pricelists, { foreignKey: "pricelistId", onDelete: "RESTRICT" });
db.pricelists.hasMany(db.pricelistItems, { foreignKey: "pricelistId" });

db.pricelistItems.belongsTo(db.goods, { foreignKey: "goodsId", onDelete: "RESTRICT" });
db.goods.hasMany(db.pricelistItems, { foreignKey: "goodsId" });

db.orderItems.belongsTo(db.orders, { foreignKey: "orderId", onDelete: "RESTRICT" });
db.orders.hasMany(db.orderItems, { foreignKey: "orderId" });

db.orderItems.belongsTo(db.goods, { foreignKey: "goodsId", onDelete: "RESTRICT" });
db.goods.hasMany(db.orderItems, { foreignKey: "goodsId" });

module.exports = db;
