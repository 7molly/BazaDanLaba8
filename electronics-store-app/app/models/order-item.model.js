module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define("orderitem", {
    orderId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    goodsId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    qty: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });

  return OrderItem;
};
