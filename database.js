const { Sequelize } = require('sequelize');

// SQLite база создается автоматически в файле database.sqlite
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './alexandrova.sqlite', // Файл с именем проекта
    logging: false
});

module.exports = sequelize;
