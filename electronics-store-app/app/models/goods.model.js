module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define("goods", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    article: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    brand: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    certificate: {
      type: Sequelize.INTEGER
    },
    warrantyMonths: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 12
    },
    description: {
      type: Sequelize.STRING(256)
    },
    groupId: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });

  return Goods;
};
