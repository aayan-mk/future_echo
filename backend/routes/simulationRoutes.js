const express = require('express');
const router = express.Router();
const { runSimulation, getResults, getDecisionOptions } = require('../controllers/simulationController');
const auth = require('../middleware/authMiddleware');

router.post('/run', auth, runSimulation);
router.get('/results', auth, getResults);
router.get('/decisions', auth, getDecisionOptions);

module.exports = router;
