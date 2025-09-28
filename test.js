const sequelize = require('./database');
const User = require('./models/User');

async function testDatabase() {
    try {
        console.log('Тестируем подключение к БД...');

        await sequelize.authenticate();
        console.log('Подключение к БД: ОК');

        await sequelize.sync();
        console.log('Синхронизация таблиц: ОК');

        // Пробуем создать тестового пользователя
        console.log('Пробуем создать пользователя...');
        const testUser = await User.create({
            name: 'Тестовый пользователь',
            email: 'test@example.com',
            age: 25
        });
        console.log('Пользователь создан:', testUser.toJSON());

        // Пробуем прочитать
        console.log('Пробуем прочитать пользователей...');
        const users = await User.findAll();
        console.log('Пользователи в базе:', users.length);

    } catch (error) {
        console.error('Ошибка теста:', error);
    } finally {
        await sequelize.close();
    }
}

testDatabase();
