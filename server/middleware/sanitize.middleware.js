// Removes MongoDB operator-shaped keys before they reach application code.
function clean(value) {
  if (Array.isArray(value)) return value.map(clean)
  if (!value || typeof value !== 'object') return value
  return Object.entries(value).reduce((safe, [key, item]) => {
    if (!key.startsWith('$') && !key.includes('.')) safe[key] = clean(item)
    return safe
  }, {})
}
module.exports = (req, res, next) => {
  if (req.body) req.body = clean(req.body)
  next()
}
