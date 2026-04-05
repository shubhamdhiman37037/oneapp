module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "ratings",
    {
      ...require("./cors")(Sequelize, DataTypes),
      ratedBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      providerId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      rating: {
        type: DataTypes.ENUM("0", "1", "2", "3", "4", "5"),
        allowNull: true,
        defaultValue: null,
      },
      review: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      timestamps: true,
      tableName: "ratings",
    }
  );
};
