# node-mvc

````md
## Project Setup Commands

### Install dependencies
```bash
npm install dotenv express mysql2 joi knex
````

---

## Environment Setup (.env)

Create a `.env` file in the root directory:

```env
DB_HOST=your_host
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database
PORT=3000
```

### Purpose:

* Store sensitive database credentials securely
* Used by `dotenv` to load environment variables into `process.env`

---

## Load Environment Variables

In your app entry file (e.g. `env.js`):

```js
require('dotenv').config();
```

### Purpose:

* Loads `.env` values into `process.env`
* Makes DB config accessible in code

---

## Database Setup (Knex)

Initialize Knex configuration:

```bash
npx knex init
```

### IMPORTANT CHANGE (MySQL setup in knexfile.js)

Update `knexfile.js` to use MySQL:

```js
const env = require("./src/config/env");

module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    }
  }
};
```

---

## Migrations (Database Tables)

Create migration file:

```bash
npx knex migrate:make create_products_table
```

Run migrations:

```bash
npx knex migrate:latest
```

---

## Purpose Summary

* **dotenv** → manage environment variables (.env)
* **express** → API server framework
* **mysql2** → MySQL database driver
* **joi** → request validation
* **knex** → database migrations & schema management

---

## Flow Overview

1. Setup `.env`
2. Load config using `dotenv`
3. Configure `knexfile.js` for MySQL
4. Create migrations
5. Run migrations to create tables
