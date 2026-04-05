module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "serviceCountries",
    {
      ...require("./cors")(Sequelize, DataTypes),
      companyId: {
        type: Sequelize.UUID,
        allowNull: true,
        defaultValue: null,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      country: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      timestamps: true,
      tableName: "serviceCountries",
    }
  );
};
