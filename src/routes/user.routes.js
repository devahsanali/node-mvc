const express = require('express');
const router = express.Router();

const controller = require('../controllers/user.controller');

const validate = require('../middlewares/validate.middleware');

const { registerSchema, loginSchema } = require('../validations/user.validation');

router.post('/register', validate(registerSchema), controller.register);

router.post('/login', validate(loginSchema), controller.login);

router.post('/logout', controller.logout);

module.exports = router;





