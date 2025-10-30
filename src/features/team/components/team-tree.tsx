import React, { useState } from 'react'
import Tree from '@/components/tree/tree'
import TreeProvider from '@/components/tree/tree-provider'
import { TreeNode } from '@/components/tree/tree-node'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface TeamMember {
  name: string
  role: string
  avatar?: string
}

type TeamNode = TreeNode<TeamMember>

const mockTeamMembers: TeamNode[] = [
  {
    id: '1',
    data: {
      name: 'John Doe',
      role: 'CEO',
      avatar: 'https://ui-avatars.com/api/?name=John+Doe'
    },
    children: [
      {
        id: '2',
        data: {
          name: 'Jane Smith',
          role: 'CTO',
          avatar: 'https://ui-avatars.com/api/?name=Jane+Smith'
        },
        children: [
          {
            id: '3',
            data: {
              name: 'Bob Johnson',
              role: 'Engineering Manager',
              avatar: 'https://ui-avatars.com/api/?name=Bob+Johnson'
            },
            children: [
              {
                id: '4',
                data: {
                  name: 'Alice Williams',
                  role: 'Software Engineer',
                  avatar: 'https://ui-avatars.com/api/?name=Alice+Williams'
                }
              },
              {
                id: '5',
                data: {
                  name: 'Charlie Brown',
                  role: 'Software Engineer',
                  avatar: 'https://ui-avatars.com/api/?name=Charlie+Brown'
                }
              }
            ]
          }
        ]
      },
      {
        id: '6',
        data: {
          name: 'Mike Davis',
          role: 'CFO',
          avatar: 'https://ui-avatars.com/api/?name=Mike+Davis'
        }
      },
      {
        id: '7',
        data: {
          name: 'Sarah Wilson',
          role: 'COO',
          avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson'
        }
      }
    ]
  }
]

const TeamTree: React.FC = () => {
  const [teamNodes, setTeamNodes] = useState<TeamNode[]>(mockTeamMembers)
  
  const renderTeamNode = (node: TeamNode) => {
    const { name, role, avatar } = node.data
    
    return (
      <div className='flex items-center space-x-3'>
        <Avatar className='h-8 w-8'>
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className='flex flex-col'>
          <span className='font-medium'>{name}</span>
          <span className='text-xs text-muted-foreground'>{role}</span>
        </div>
      </div>
    )
  }
  
  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h2 className='text-2xl font-bold'>Team Hierarchy</h2>
          <p className='text-muted-foreground'>Manage your team's structure and roles</p>
        </div>
      </div>
      
      <TreeProvider>
        <Tree
          nodes={teamNodes}
          onNodesChange={setTeamNodes}
          renderNode={renderTeamNode}
          searchPlaceholder='Search team members...'
        />
      </TreeProvider>
    </div>
  )
}

export default TeamTree