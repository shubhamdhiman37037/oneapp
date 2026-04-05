module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "messages",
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
      message: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
      messageType:{
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
      isRead: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0, // 0: unread, 1: read
      },
      deletedBy:{
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      }
    },
    {
      timestamps: true,
      tableName: "messages",
    }
  );
};
