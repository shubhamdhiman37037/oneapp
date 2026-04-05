module.exports = (Sequelize, sequelize, DataTypes) => {
  return sequelize.define(
    "users",
    {
      ...require("./cors")(Sequelize, DataTypes),

      role: {
        type: DataTypes.INTEGER, // 0 for admin 1 for user 2 for business
        allowNull: false,
        defaultValue: 1,
        comment: "0 for admin 1 for user 2 for business",
      },

      fullName: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },

      countryCode: {
        type: DataTypes.STRING(10),
        allowNull: false,
      },

      phoneNumber: {
        type: DataTypes.STRING(15),
        allowNull: false,
      },

      password: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      profilePicture: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      isProfileComplete: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0, // 0 means no 1 means yes
        comment: "0 means not complete, 1 means complete",
      },

      isVerified: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0, // 0 means no 1 means yes
        comment: "0 means not complete, 1 means complete // thisis only for business accounts",
      },

      otpVerify: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0, // 0 means not verified 1 means verified
        comment: "0 means not verified, 1 means verified",
      },

      status: {
        type: DataTypes.INTEGER,
        defaultValue: 0, // 0 means inactive. 1 means active
        comment: "0 => inactive, 1 => active",
      },

      isNotificationOn: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1, // 0 means no, 1 means yes
      },

      socketId: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      socialId: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      socialType: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0, // 0 means google, 1 means facebook, 2 means apple
        comment: "0 => google, 1 => facebook, 2 => apple",
      },

      businessName: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      registrationNumber: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      countryOfRegistration: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      businessAddress: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      businessAddressLatitude: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      businessAddressLongitude: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      serviceId: {
        type: Sequelize.UUID,
        allowNull: true,
        defaultValue: null,
        references: {
          model: "services",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      companyImage: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      companyBio: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },

      companyEmail: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },

      companyPhoneNumber: {
        type: DataTypes.STRING(15),
        allowNull: true,
      },

      primaryContactPerson: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      certificateOfIncorporation: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      validIdOfOwner: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      proofOfAddress: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      pricePerPound: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0,
      },

      pricePerDimensions: {
        type: DataTypes.STRING(100),
        allowNull: true,
        defaultValue: null,
      },

      numberOfFlightsPerWeekTo: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },

      numberOfFlightsPerWeekFrom: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },

      deliveryTime: {
        type: DataTypes.STRING(100),
        allowNull: true,
        defaultValue: null,
      },

      policy: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: null,
      },

      adminCommision: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: 0,
      },

      resetToken: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      resetTokenExpires: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: null,
      },

      deviceToken: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },

      deviceType: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      timestamps: true,
      tableName: "users",
    }
  );
};
