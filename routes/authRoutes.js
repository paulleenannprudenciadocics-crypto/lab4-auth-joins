const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/authController');

router.post('/login', authCtrl.login);  // <- This defines /api/auth/login

module.exports = router;
