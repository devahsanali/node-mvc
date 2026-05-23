const db = require('../config/db');

const insert = async ({ name, email, password }) => {
    const query = `
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.execute(query, [name, email, password]);

    return result;
};

const findByEmail = async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

    return rows[0];
};

module.exports = {
    insert,
    findByEmail
};




