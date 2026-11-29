module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    customerId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    pricelistId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    orderDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    createdTime: {
      type: Sequelize.TIME,
      allowNull: false
    },
    paymentTime: {
      type: Sequelize.TIME
    },
    deliveryTime: {
      type: Sequelize.TIME
    },
    deliveryMethod: {
      type: Sequelize.STRING(30),
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(30),
      allowNull: false
    }
  });

  return Order;
};
