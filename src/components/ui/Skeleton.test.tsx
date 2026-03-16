import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { Skeleton } from './Skeleton'

describe('Skeleton Component', () => {
  it('renders correctly with default classes', () => {
    const { container } = render(<Skeleton data-testid="skeleton" />)
    const element = container.firstChild as HTMLElement
    
    expect(element).toBeInTheDocument()
    expect(element.className).toContain('animate-pulse')
    expect(element.className).toContain('rounded-md')
    expect(element.className).toContain('bg-slate-200')
  })

  it('merges custom classes correctly', () => {
    const { container } = render(<Skeleton className="h-10 w-full bg-red-500" />)
    const element = container.firstChild as HTMLElement
    
    expect(element.className).toContain('h-10')
    expect(element.className).toContain('w-full')
    expect(element.className).toContain('bg-red-500')
    expect(element.className).not.toContain('bg-slate-200') // twMerge should remove the conflicting bg class
  })

  it('passes additional HTML attributes', () => {
    const { getByTestId } = render(<Skeleton data-testid="my-skeleton" aria-label="loading" />)
    const element = getByTestId('my-skeleton')
    
    expect(element).toHaveAttribute('aria-label', 'loading')
  })
})
