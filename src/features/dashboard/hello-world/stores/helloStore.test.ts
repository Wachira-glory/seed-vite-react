import { describe, it, expect, beforeEach } from 'vitest'
import { useHelloStore } from './helloStore'

describe('HelloStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useHelloStore.setState({
      count: 0,
      status: 'disconnected',
      lastError: null
    })
  })

  it('should initialize with default state', () => {
    const state = useHelloStore.getState()
    expect(state.count).toBe(0)
    expect(state.status).toBe('disconnected')
    expect(state.lastError).toBeNull()
  })

  it('should increment count', () => {
    useHelloStore.getState().increment()
    expect(useHelloStore.getState().count).toBe(1)
  })

  it('should decrement count', () => {
    useHelloStore.getState().increment() // Set to 1
    useHelloStore.getState().decrement()
    expect(useHelloStore.getState().count).toBe(0)
  })

  it('should update status', () => {
    useHelloStore.getState().setStatus('connected')
    expect(useHelloStore.getState().status).toBe('connected')
  })

  it('should update error', () => {
    useHelloStore.getState().setError('Connection failed')
    expect(useHelloStore.getState().lastError).toBe('Connection failed')
  })
})
