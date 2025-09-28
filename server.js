const express = require('express');
const cors = require('cors');
const sequelize = require('./database');
const userRoutes = require('./routes/users');

const app = express();
const PORT = 3000;

app.use(cors());
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.json());
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Alexandorva API работает!',
        endpoints: {
            'GET /api/users': 'Все пользователи',
            'GET /api/users/:id': 'Пользователь по ID',
            'POST /api/users': 'Создать пользователя',
            'PUT /api/users/:id': 'Обновить пользователя',
            'DELETE /api/users/:id': 'Удалить пользователя'
        }
    });
});

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Подключение к SQLite установлено');

        await sequelize.sync({ force: true });
        console.log('Таблицы созданы/пересозданы');

        app.listen(PORT, () => {
            console.log(`Сервер на http://localhost:${PORT}`);
            console.log('Тестируйте через PowerShell:');
            console.log('Invoke-RestMethod -Uri "http://localhost:3000/api/users" -Method GET');
        });

    } catch (error) {
        console.error('Ошибка:', error);
    }
}

startServer();
