import { createFileRoute } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'
import { utilRoute } from './util/route'

export const Route = createFileRoute('/_authenticated')({  
  component: AuthenticatedLayout,
  children: [utilRoute],
})
