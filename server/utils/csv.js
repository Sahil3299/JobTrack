function safeCell(value) { const text = value == null ? '' : String(value); const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text; return `"${safe.replace(/"/g, '""')}"` }
function makeCsv(rows, headers) { return [headers.map((item) => safeCell(item.label)).join(','), ...rows.map((row) => headers.map((item) => safeCell(item.value(row))).join(','))].join('\r\n') }
module.exports = { makeCsv }
