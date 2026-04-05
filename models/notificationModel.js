module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "notifications",
    {
      ...require("./cors")(Sequelize, DataTypes),
      senderId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      receiverId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      title:{
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
      message: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      timestamps: true,
      tableName: "notifications",
    }
  );
};
