module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "reports",
    {
      ...require("./cors")(Sequelize, DataTypes),
      reportedBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      reportedTo: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      reason: {
        type: DataTypes.TEXT,
        allowNull: true,
      }
    },
    {
      timestamps: true,
      tableName: "reports",
    }
  );
};
