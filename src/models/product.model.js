const db = require('../config/db');

const insert = async ({ name, description, price }) => {
    const query = `
    INSERT INTO products (name, description, price)
    VALUES (?, ?, ?)
  `;

    const [result] = await db.execute(query, [name, description, price]);

    return result;
};

const findAll = async () => {
    const [rows] = await db.execute('SELECT * FROM products');

    return rows;
};

const findById = async (id) => {
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);

    return rows[0];
};

const updateById = async (id, { name, description, price }) => {
    const [result] = await db.execute(
        `
    UPDATE products
    SET name = ?, description = ?, price = ?
    WHERE id = ?
    `,
        [name, description, price, id]
    );

    return result;
};

const deleteById = async (id) => {
    const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);

    return result;
};

module.exports = {
    insert,
    findAll,
    findById,
    updateById,
    deleteById
};

