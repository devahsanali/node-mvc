require('dotenv').config();

const requiredEnv = [
    'DB_HOST',
    'DB_USER',
    'DB_NAME',
    'DB_PASSWORD',
    'JWT_SECRET'
];

requiredEnv.forEach((key) => {
    if (!process.env[key]) {
        throw new Error(`Missing ${key} in .env`);
    }
});

module.exports = {
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    PORT: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET
};