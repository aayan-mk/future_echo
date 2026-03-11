const express = require('express');
const router = express.Router();
const { generatePaths, getTimeline, getSkillsGap } = require('../controllers/futureController');
const auth = require('../middleware/authMiddleware');

router.post('/generate', auth, generatePaths);
router.get('/timeline', auth, getTimeline);
router.get('/skills-gap', auth, getSkillsGap);

module.exports = router;
