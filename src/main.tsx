import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { Providers } from './app/providers'
import { createAppRouter } from './app/router'
import './index.css'

const router = createAppRouter()

const app = (
  <StrictMode>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>
)

const rootElement = document.getElementById('root')

if (rootElement && rootElement.hasChildNodes() && !rootElement.innerHTML.includes('<!--app-html-->')) {
  hydrateRoot(rootElement, app)
} else if (rootElement) {
  createRoot(rootElement).render(app)
}
