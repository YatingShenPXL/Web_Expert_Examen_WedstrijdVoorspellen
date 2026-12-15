const express = require('express');
const teamController = require('../controllers/teamController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/', authorize('admin', 'player'), teamController.getTeams);

module.exports = router;