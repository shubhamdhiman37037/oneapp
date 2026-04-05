module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "services",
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
      tableName: "services",
    }
  );
};
