import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { ChevronRight, MoreHorizontal } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface BreadcrumbProps extends React.ComponentProps<'nav'> {
  separator?: React.ReactNode
}

export const Breadcrumb = React.forwardRef<
  HTMLElement,
  BreadcrumbProps
>(({ ...props }, ref) => {
  return (
    <nav
      ref={ref}
      data-slot='breadcrumb'
      className='flex items-center gap-2 text-sm text-muted-foreground'
      aria-label='Breadcrumb'
      {...props}
    />
  )
})
Breadcrumb.displayName = 'Breadcrumb'

export interface BreadcrumbListProps extends React.ComponentProps<'ol'> {}

export const BreadcrumbList = React.forwardRef<
  HTMLOListElement,
  BreadcrumbListProps
>(({ className, ...props }, ref) => {
  return (
    <ol
      ref={ref}
      data-slot='breadcrumb-list'
      className={cn('flex items-center gap-2', className)}
      {...props}
    />
  )
})
BreadcrumbList.displayName = 'BreadcrumbList'

export interface BreadcrumbItemProps extends React.ComponentProps<'li'> {}

export const BreadcrumbItem = React.forwardRef<
  HTMLLIElement,
  BreadcrumbItemProps
>(({ className, ...props }, ref) => {
  return (
    <li
      ref={ref}
      data-slot='breadcrumb-item'
      className={cn('inline-flex items-center gap-2', className)}
      {...props}
    />
  )
})
BreadcrumbItem.displayName = 'BreadcrumbItem'

export interface BreadcrumbLinkProps extends React.ComponentProps<'a'> {
  asChild?: boolean
}

export const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  BreadcrumbLinkProps
>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      ref={ref}
      data-slot='breadcrumb-link'
      className={cn(
        'transition-colors hover:text-foreground focus:outline-none focus:underline',
        className
      )}
      {...props}
    />
  )
})
BreadcrumbLink.displayName = 'BreadcrumbLink'

export interface BreadcrumbPageProps extends React.ComponentProps<'span'> {}

export const BreadcrumbPage = React.forwardRef<
  HTMLSpanElement,
  BreadcrumbPageProps
>(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      data-slot='breadcrumb-page'
      className={cn('font-medium text-foreground', className)}
      aria-current='page'
      {...props}
    />
  )
})
BreadcrumbPage.displayName = 'BreadcrumbPage'

export interface BreadcrumbSeparatorProps extends React.ComponentProps<'li'> {
  children?: React.ReactNode
}

export const BreadcrumbSeparator = React.forwardRef<
  HTMLLIElement,
  BreadcrumbSeparatorProps
>(({ children, ...props }, ref) => {
  return (
    <li
      ref={ref}
      data-slot='breadcrumb-separator'
      aria-hidden='true'
      {...props}
    >
      {children || <ChevronRight className='size-4' />}
    </li>
  )
})
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator'

export interface BreadcrumbEllipsisProps extends React.ComponentProps<'span'> {}

export const BreadcrumbEllipsis = React.forwardRef<
  HTMLSpanElement,
  BreadcrumbEllipsisProps
>(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      data-slot='breadcrumb-ellipsis'
      className={cn('flex items-center justify-center size-6', className)}
      {...props}
    >
      <MoreHorizontal className='size-4' />
      <span className='sr-only'>More</span>
    </span>
  )
})
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis'