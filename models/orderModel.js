module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "orders",
    {
      ...require("./cors")(Sequelize, DataTypes),
      orderedBy: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      providerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      uniqueOrderId: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      date: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: null,
      },

      pickupLocation: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      pickupLatitude: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      pickupLongitude: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      destinationLocation: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      destinationLatitude: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      destinationLongitude: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      packageWeight: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
      packageTypeId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "packageTypes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      invoice: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      requestStatus: {
        type: DataTypes.ENUM("pending", "accepted", "rejected"),
        allowNull: false,
        defaultValue: "pending",
      },

      orderStatus: {
        type: DataTypes.ENUM("pending", "inProgress", "completed", "cancelled"),
        allowNull: false,
        defaultValue: "pending",
      },

      totalPrice: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0,
      },

      paidAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0,
      },

      pendingAmount: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0,
      },
    },
    {
      timestamps: true,
      tableName: "orders",
    }
  );
};
