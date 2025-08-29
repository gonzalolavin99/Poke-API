import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { usePagination } from './usePagination'

describe('usePagination', () => {
  it('should initialize with correct values', () => {
    const { result } = renderHook(() => 
      usePagination({ totalItems: 100, itemsPerPage: 10 })
    )

    expect(result.current.currentPage).toBe(1)
    expect(result.current.totalPages).toBe(10)
    expect(result.current.offset).toBe(0)
  })

  it('should go to next page', () => {
    const { result } = renderHook(() => 
      usePagination({ totalItems: 100, itemsPerPage: 10 })
    )

    act(() => {
      result.current.nextPage()
    })

    expect(result.current.currentPage).toBe(2)
    expect(result.current.offset).toBe(10)
  })

  it('should go to previous page', () => {
    const { result } = renderHook(() => 
      usePagination({ totalItems: 100, itemsPerPage: 10, initialPage: 3 })
    )

    act(() => {
      result.current.previousPage()
    })

    expect(result.current.currentPage).toBe(2)
    expect(result.current.offset).toBe(10)
  })

  it('should not go below page 1', () => {
    const { result } = renderHook(() => 
      usePagination({ totalItems: 100, itemsPerPage: 10 })
    )

    act(() => {
      result.current.previousPage()
    })

    expect(result.current.currentPage).toBe(1)
  })

  it('should not go above total pages', () => {
    const { result } = renderHook(() => 
      usePagination({ totalItems: 100, itemsPerPage: 10, initialPage: 10 })
    )

    act(() => {
      result.current.nextPage()
    })

    expect(result.current.currentPage).toBe(10)
  })
})