const router = require('express').Router()
const controller = require('../controllers/dashboard.controller')
const { requireAuth } = require('../middleware/auth.middleware')
router.use(requireAuth)
router.get('/stats', controller.stats); router.get('/recent', controller.recent); router.get('/upcoming', controller.upcoming)
module.exports = router
