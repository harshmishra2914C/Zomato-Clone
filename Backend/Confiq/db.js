const Sequelize = require("sequelize");

const db = new Sequelize(
  "mysql://root:QNxdBdvIdtEGOgxaIWCCGvJWNcPfFIgc@tokaido.proxy.rlwy.net:12125/railway",
  {
  logging: false,
  },
);

module.exports = db;
