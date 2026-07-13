const Sequelize = require("sequelize");

console.log("MYSQL_URL:", process.env.MYSQL_URL);

const db = new Sequelize(process.env.MYSQL_URL, {
  logging: false,
});

module.exports = db;
