import { useLocation, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

interface BreadcrumbItem {
  title: string
  href?: string
  isCurrent?: boolean
}

/**
 * Custom hook for managing breadcrumbs
 * @param items - Array of breadcrumb items
 */
export function useBreadcrumbs(items: BreadcrumbItem[]) {
  const navigate = useNavigate()
  const location = useLocation()
  const [breadcrumbItems, setBreadcrumbItems] = useState<BreadcrumbItem[]>(items)
  
  useEffect(() => {
    // Update isCurrent flag based on current location
    const updatedItems = items.map((item) => ({
      ...item,
      isCurrent: item.href === location.pathname
    }))
    setBreadcrumbItems(updatedItems)
  }, [items, location.pathname])
  
  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    if (item.href) {
      navigate({ to: item.href })
    }
  }
  
  return {
    breadcrumbItems,
    handleBreadcrumbClick
  }
}