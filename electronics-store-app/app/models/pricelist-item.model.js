module.exports = (sequelize, Sequelize) => {
  const PricelistItem = sequelize.define("pricelistitem", {
    pricelistId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    goodsId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    discountPct: {
      type: Sequelize.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 0
    }
  });

  return PricelistItem;
};
