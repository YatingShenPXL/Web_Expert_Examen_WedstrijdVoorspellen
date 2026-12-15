const express = require('express');
const playerController = require('../controllers/playerController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate, authorize('player'));

router.get('/predictions', playerController.getPredictions);
router.get('/ranking', playerController.getRanking);

module.exports = router;