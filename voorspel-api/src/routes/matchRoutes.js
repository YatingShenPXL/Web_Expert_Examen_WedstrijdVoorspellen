const express = require('express');
const matchController = require('../controllers/matchController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/', authorize('admin', 'player'), matchController.getMatches);
router.post('/:id/predictions', authorize('player'), matchController.createPrediction);
router.post('/:id/result', authorize('admin'), matchController.enterResult);

module.exports = router;