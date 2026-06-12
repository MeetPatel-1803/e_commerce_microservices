const express = require('express');
const validate = require('../../middlewares/validate.middleware');
const {
  loginSchema,
  registerSchema,
} = require('../../validations/auth.validation');
const authController = require('../../controllers/auth.controller');
const authUser = require('../../middlewares/auth.middleware');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);

router.post('/login', validate(loginSchema), authController.login);

router.get('/profile', authUser, authController.getProfile);

module.exports = router;
