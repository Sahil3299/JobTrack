const Activity = require('../models/Activity')
exports.logActivity = (payload) => Activity.create(payload)
