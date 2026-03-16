import { Link, useMatches } from '@tanstack/react-router'
import { Fragment } from 'react'

export function Breadcrumbs() {
  const matches = useMatches()

  // Filter out routes that don't have a title in staticData
  // We use 'any' cast because staticData is not strictly typed by default without augmentation
  const crumbs = matches
    .filter((match) => (match.staticData as any)?.title)
    .map((match) => ({
      title: (match.staticData as any).title as string,
      path: match.pathname,
    }))

  // Don't show breadcrumbs if we are on the home page only, or if there are no crumbs
  if (crumbs.length === 0) return null
  
  // Optional: You might want to hide breadcrumbs on the absolute home page if it's the only crumb
  // if (crumbs.length === 1 && crumbs[0].path === '/') return null

  return (
    <nav className="flex mb-4" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1

          return (
            <Fragment key={crumb.path}>
              {index > 0 && (
                <svg
                  className="h-5 w-5 flex-shrink-0 text-gray-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                </svg>
              )}
              <li>
                <div className="flex items-center">
                  {isLast ? (
                    <span className="text-sm font-medium text-gray-500" aria-current="page">
                      {crumb.title}
                    </span>
                  ) : (
                    <Link
                      to={crumb.path}
                      className="text-sm font-medium text-gray-500 hover:text-gray-700"
                    >
                      {crumb.title}
                    </Link>
                  )}
                </div>
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
