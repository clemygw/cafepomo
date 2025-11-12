import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StorageProvider, ThemeProvider, ShapeProvider } from './contexts'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ShapeProvider>
        <StorageProvider>
          <App />
        </StorageProvider>
      </ShapeProvider>
    </ThemeProvider>
  </StrictMode>,
)
