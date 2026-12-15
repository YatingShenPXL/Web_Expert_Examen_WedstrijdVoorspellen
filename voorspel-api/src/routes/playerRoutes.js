const express = require('express');
const playerController = require('../controllers/playerController');
const devUser = require('../middleware/devUser');

const router = express.Router();

// TODO auth: vervang devUser door authenticate, authorize('player')
router.use(devUser);

router.get('/predictions', playerController.getPredictions);
router.get('/ranking', playerController.getRanking);

module.exports = router;