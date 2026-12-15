const express = require('express');
const matchController = require('../controllers/matchController');
const devUser = require('../middleware/devUser');
const authorize = require('../middleware/authorize');

const router = express.Router();

// TODO auth: vervang devUser door authenticate
router.use(devUser);

router.get('/', authorize('admin', 'player'), matchController.getMatches);
router.post('/:id/predictions', authorize('player'), matchController.createPrediction);
router.post('/:id/result', authorize('admin'), matchController.enterResult);

module.exports = router;