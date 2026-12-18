const router = require('express').Router()
const controller = require('../controllers/analytics.controller')
const { requireAuth } = require('../middleware/auth.middleware')
router.use(requireAuth)
router.get('/overview', controller.overview); router.get('/applications', controller.applications); router.get('/conversion', controller.conversion)
module.exports = router
