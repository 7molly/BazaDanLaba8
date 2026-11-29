module.exports = (sequelize, Sequelize) => {
  const Pricelist = sequelize.define("pricelist", {
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    plDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  });

  return Pricelist;
};
