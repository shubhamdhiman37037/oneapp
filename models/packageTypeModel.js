module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "packageTypes",
    {
      ...require("./cors")(Sequelize, DataTypes),
      title: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      timestamps: true,
      tableName: "packageTypes",
    }
  );
};
