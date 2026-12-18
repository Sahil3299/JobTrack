export const dateOnly = (value) => value ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value)) : '—'
export const dateTime = (value) => value ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '—'
export const inputDate = (value) => value ? new Date(value).toISOString().slice(0, 10) : ''
export const today = () => new Date().toISOString().slice(0, 10)
