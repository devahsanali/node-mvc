const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');

const register = async ({ name, email, password }) => {
    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
        throw new Error('Email already in use');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await userModel.insert({ name, email, password: hashedPassword });

    return {
        id: result.insertId,
        name,
        email
    };
};

const login = async ({ email, password }) => {
    const user = await userModel.findByEmail(email);
    if (!user) {
        throw new Error('Invalid credentials');
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    // Generate token
    const token = jwt.sign(
        { id: user.id, email: user.email },
        env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    return {
        token,
        user: {
            id: user.id,
            email: user.email
        }
    };
};

const logout = (token) => {
    try {
        jwt.verify(token, env.JWT_SECRET);

        return {
            message: 'Logged out successfully'
        };

    } catch (err) {
        throw {
            status: 401,
            message: 'Invalid or expired token'
        };
    }   
};
module.exports = {
    register,
    login,
    logout
};



