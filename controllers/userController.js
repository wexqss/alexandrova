const User = require('../models/User');

const getAllUsers = async (req, res) => {
    try {
        console.log('📋 Получение всех пользователей');
        const users = await User.findAll();
        console.log(`✅ Найдено пользователей: ${users.length}`);
        res.json(users);
    } catch (error) {
        console.error('❌ Ошибка получения пользователей:', error);
        res.status(500).json({ error: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        console.log(`🔍 Поиск пользователя с ID: ${req.params.id}`);
        const user = await User.findByPk(req.params.id);
        if (user) {
            console.log('✅ Пользователь найден:', user.toJSON());
            res.json(user);
        } else {
            console.log('❌ Пользователь не найден');
            res.status(404).json({ error: 'Пользователь не найден' });
        }
    } catch (error) {
        console.error('❌ Ошибка поиска пользователя:', error);
        res.status(500).json({ error: error.message });
    }
};

const createUser = async (req, res) => {
    try {
        console.log('➕ Создание пользователя:', req.body);
        const { name, email, age } = req.body;

        if (!name || !email) {
            return res.status(400).json({ error: 'Имя и email обязательны' });
        }

        const user = await User.create({ name, email, age });
        console.log('✅ Пользователь создан:', user.toJSON());
        res.status(201).json(user);
    } catch (error) {
        console.error('❌ Ошибка создания пользователя:', error);
        if (error.name === 'SequelizeUniqueConstraintError') {
            res.status(400).json({ error: 'Email уже существует' });
        } else {
            res.status(500).json({ error: error.message });
        }
    }
};

const updateUser = async (req, res) => {
    try {
        console.log(`✏️ Обновление пользователя ${req.params.id}:`, req.body);
        const { name, email, age } = req.body;
        const user = await User.findByPk(req.params.id);

        if (!user) {
            console.log('❌ Пользователь для обновления не найден');
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        await user.update({ name, email, age });
        console.log('✅ Пользователь обновлен:', user.toJSON());
        res.json(user);
    } catch (error) {
        console.error('❌ Ошибка обновления пользователя:', error);
        res.status(500).json({ error: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        console.log(`🗑️ Удаление пользователя ${req.params.id}`);
        const user = await User.findByPk(req.params.id);

        if (!user) {
            console.log('❌ Пользователь для удаления не найден');
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        await user.destroy();
        console.log('✅ Пользователь удален');
        res.json({ message: 'Пользователь удален' });
    } catch (error) {
        console.error('❌ Ошибка удаления пользователя:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};