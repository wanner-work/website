import { createContext } from 'react'

// True while the mobile sheet scrolls as one piece because the visible
// viewport is short (the software keyboard is open). The body then grows to
// its content instead of scrolling inside the sheet.
const DialogCompactContext = createContext(false)

export default DialogCompactContext
