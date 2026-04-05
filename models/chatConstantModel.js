module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "chatConstants",
    {
      ...require("./cors")(Sequelize, DataTypes),
      senderId: {
        type: Sequelize.UUID,
        allowNull: false,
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
      lastMessageId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "messages",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      deletedBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "messages",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      timestamps: true,
      tableName: "chatConstants",
    }
  );
};
