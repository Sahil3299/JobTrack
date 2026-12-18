import { createContext, useEffect, useMemo, useState } from 'react'
export const ThemeContext = createContext(null)
export function ThemeProvider({ children }) { const [theme, setTheme] = useState('light'); useEffect(() => { const resolved = theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : theme; document.documentElement.dataset.theme = resolved }, [theme]); const value = useMemo(() => ({ theme, setTheme }), [theme]); return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider> }
