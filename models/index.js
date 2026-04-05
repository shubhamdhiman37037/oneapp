const Sequelize = require("sequelize");
const sequelize = require("../dbConnection").sequelize;

module.exports = {
  serviceMOdel: require("./serviceModel")(Sequelize, sequelize, Sequelize.DataTypes),
  packageTypeModel: require("./packageTypeModel")(Sequelize, sequelize, Sequelize.DataTypes),
  serviceCountriesModel: require("./serviceCountriesModel")(Sequelize, sequelize, Sequelize.DataTypes),
  userModel: require("./userModel")(Sequelize, sequelize, Sequelize.DataTypes),
  orderModel: require("./orderModel")(Sequelize, sequelize, Sequelize.DataTypes),
  notificationModel: require("./notificationModel")(Sequelize, sequelize, Sequelize.DataTypes),
  messageModel: require("./messageModel")(Sequelize, sequelize, Sequelize.DataTypes),
  chatConstantModel: require("./chatConstantModel")(Sequelize, sequelize, Sequelize.DataTypes),
  reportModel: require("./reportModel")(Sequelize, sequelize, Sequelize.DataTypes),
  ratingModel: require("./ratingModel")(Sequelize, sequelize, Sequelize.DataTypes),
  transactionModel: require("./transactionModel")(Sequelize, sequelize, Sequelize.DataTypes),
  cmsModel: require("./cmsModel")(Sequelize, sequelize, Sequelize.DataTypes),
};
