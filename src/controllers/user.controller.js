const userService = require('../services/user.service');

const register = async (req, res, next) => {
    try {
        const user = await userService.register(req.body);

        res.status(201).json({
            message: 'User registered successfully',
            user
        });
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const result = await userService.login(req.body);

        res.json({
            message: 'Logged in successfully',
            ...result
        });
    } catch (error) {
        next(error);
    }
};

const logout = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(400).json({ message: 'No token provided' });
        }

        const result = await userService.logout(token);

        res.json(result);
    } catch (error) {
        if (error.status === 401) {
            return res.status(401).json({ message: error.message });
        }

        next(error);
    }
};

module.exports = {
    register,
    login,
    logout
};




