module.exports = (sequelize, Sequelize) => {
  const ProductGroup = sequelize.define("productgroup", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING(256)
    },
    baseProductGroup: {
      type: Sequelize.INTEGER
    }
  });

  ProductGroup.belongsTo(ProductGroup, {
    foreignKey: "baseProductGroup",
    as: "parentGroup"
  });

  return ProductGroup;
};
