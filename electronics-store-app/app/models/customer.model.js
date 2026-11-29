module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    email: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    deliveryAddress: {
      type: Sequelize.STRING(256)
    },
    regDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    }
  });

  return Customer;
};
