const express = require('express');
const router = express.Router();
const User = require('../models/user.model');
const UserController = require('../controllers/user.controller');
const Auth = require('../middlewares/auth.middleware');

router.post('/signup', UserController.signup);
router.post('/login', UserController.login);
router.get('/me', Auth.authenticate, UserController.getProfile);
module.exports = router;