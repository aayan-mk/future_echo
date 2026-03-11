const express = require('express');
const router = express.Router();
const { chat } = require('../controllers/chatController');
const auth = require('../middleware/authMiddleware');

router.post('/future-self', auth, chat);

module.exports = router;
