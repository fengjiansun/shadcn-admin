import { createFileRoute } from '@tanstack/react-router'
import TeamTree from '@/features/team/components/team-tree'

import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage } from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'

import { useBreadcrumbs } from '@/hooks/use-breadcrumbs'

const Route = createFileRoute('/_authenticated/team/')({ 
  component: TeamPage,
})

function TeamPage() {
  const { breadcrumbItems, handleBreadcrumbClick } = useBreadcrumbs([
    { title: 'Dashboard', href: '/' },
    { title: 'Team', href: '/team' },
  ])

  return (
    <div className='space-y-6'>
      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbItems.map((item, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {item.isCurrent ? (
                  <BreadcrumbPage>{item.title}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={item.href} onClick={() => handleBreadcrumbClick(item)}>
                    {item.title}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < breadcrumbItems.length - 1 && (
                <BreadcrumbItem>
                  <span className='text-gray-500'>/</span>
                </BreadcrumbItem>
              )}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      
      <div className='flex items-center justify-between'>
        <h2 className='text-2xl font-bold'>Team Management</h2>
      </div>
      
      <Separator />
      
      <TeamTree />
    </div>
  )
}

export default Route