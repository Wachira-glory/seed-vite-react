import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { RouterProvider } from '@tanstack/react-router'
import { Providers } from './app/providers'
import { createAppRouter } from './app/router'
import { createMemoryHistory } from '@tanstack/react-router'

// Helper to extract SSG routes from the router configuration
function getSsgRoutes() {
  const router = createAppRouter()
  const routes: string[] = []

  // Recursively traverse the route tree
  const traverse = (route: any, parentPath: string = '') => {
    // Construct the full path
    let currentPath = parentPath
    
    // Handle root route special case or child routes
    if (route.path) {
      if (route.path === '/') {
        // If parent is empty (root), keep as /
        // If parent is not empty, append nothing (since it's an index route)
        currentPath = parentPath || '/'
      } else {
        // Standard path segment
        currentPath = parentPath === '/' || parentPath === '' 
          ? `/${route.path}` 
          : `${parentPath}/${route.path}`
      }
    }

    // Clean up double slashes
    currentPath = currentPath.replace(/\/+/g, '/')

    // Check if this route is marked for SSG
    if (route.options?.staticData?.ssg) {
      routes.push(currentPath)
    }

    // Visit children
    if (route.children) {
      route.children.forEach((child: any) => traverse(child, currentPath))
    }
  }

  // Access the internal route tree
  // @ts-ignore - We are accessing internal properties to crawl the tree
  const routeTree = router.routeTree
  traverse(routeTree)

  // Ensure unique routes
  return [...new Set(routes)]
}

export const routesToPrerender = getSsgRoutes()

export async function render(url: string) {
  const router = createAppRouter()
  
  const memoryHistory = createMemoryHistory({
    initialEntries: [url],
  })

  router.update({
    history: memoryHistory,
  })

  await router.load()

  const html = renderToString(
    <StrictMode>
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </StrictMode>
  )

  return { html }
}
