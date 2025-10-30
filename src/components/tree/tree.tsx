import React, { useState, useRef, useEffect } from 'react'
import { useDrag, useDrop } from 'react-dnd'
import { TreeNode, moveNode } from './tree-node'
import { cn } from '@/lib/utils'
import { ChevronDown, ChevronRight, MoreVertical, Plus, Trash2, UserPen, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface TreeProps<T = any> {
  nodes: TreeNode<T>[]
  onNodesChange: (nodes: TreeNode<T>[]) => void
  renderNode: (node: TreeNode<T>) => React.ReactNode
  searchPlaceholder?: string
}

interface DragItem {
  id: string
  type: 'tree-node'
}

const Tree: React.FC<TreeProps> = ({ 
  nodes, 
  onNodesChange, 
  renderNode, 
  searchPlaceholder = 'Search nodes...'
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set())
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null)
  const [editingNodeName, setEditingNodeName] = useState('')
  const [showAddNodeDialog, setShowAddNodeDialog] = useState(false)
  const [parentNodeId, setParentNodeId] = useState<string | null>(null)
  const [newNodeName, setNewNodeName] = useState('')
  
  // 过滤节点
  const filteredNodes = React.useMemo(() => {
    if (!searchTerm.trim()) return nodes
    
    const filterFunc = (node: TreeNode<T>): boolean => {
      const nodeText = renderNode(node).toString().toLowerCase()
      return nodeText.includes(searchTerm.toLowerCase())
    }
    
    // 递归过滤节点，保留匹配的节点及其祖先
    const filterTree = (nodes: TreeNode<T>[]): TreeNode<T>[] => {
      return nodes
        .map(node => {
          const filteredChildren = filterTree(node.children || [])
          const matches = filterFunc(node)
          
          if (matches || filteredChildren.length > 0) {
            return { ...node, children: filteredChildren }
          }
          
          return null
        })
        .filter((node): node is TreeNode<T> => node !== null)
    }
    
    return filterTree(nodes)
  }, [nodes, searchTerm, renderNode])
  
  // 切换节点展开状态
  const toggleNodeExpansion = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes)
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId)
    } else {
      newExpanded.add(nodeId)
    }
    setExpandedNodes(newExpanded)
  }
  
  // 展开所有节点
  const expandAllNodes = () => {
    const newExpanded = new Set<string>()
    
    const traverse = (nodes: TreeNode<T>[]) => {
      nodes.forEach(node => {
        if (node.children && node.children.length > 0) {
          newExpanded.add(node.id)
          traverse(node.children)
        }
      })
    }
    
    traverse(nodes)
    setExpandedNodes(newExpanded)
  }
  
  // 折叠所有节点
  const collapseAllNodes = () => {
    setExpandedNodes(new Set())
  }
  
  // 开始编辑节点
  const startEditingNode = (node: TreeNode<T>) => {
    setEditingNodeId(node.id)
    setEditingNodeName(renderNode(node).toString())
  }
  
  // 保存编辑后的节点
  const saveEditingNode = () => {
    if (!editingNodeId) return
    
    // 这里假设renderNode使用的是node.data.name属性
    const updateNode = (nodes: TreeNode<T>[]): TreeNode<T>[] => {
      return nodes.map(node => {
        if (node.id === editingNodeId) {
          return { ...node, data: { ...node.data, name: editingNodeName } }
        }
        if (node.children) {
          return { ...node, children: updateNode(node.children) }
        }
        return node
      })
    }
    
    const updatedNodes = updateNode(nodes)
    onNodesChange(updatedNodes)
    setEditingNodeId(null)
  }
  
  // 取消编辑节点
  const cancelEditingNode = () => {
    setEditingNodeId(null)
  }
  
  // 删除节点
  const deleteNode = (nodeId: string) => {
    const deleteNodeRecursive = (nodes: TreeNode<T>[]): TreeNode<T>[] => {
      return nodes
        .filter(node => node.id !== nodeId)
        .map(node => {
          if (node.children) {
            return { ...node, children: deleteNodeRecursive(node.children) }
          }
          return node
        })
    }
    
    const updatedNodes = deleteNodeRecursive(nodes)
    onNodesChange(updatedNodes)
  }
  
  // 添加新节点
  const addNewNode = () => {
    if (!newNodeName.trim()) return
    
    const newNode: TreeNode<T> = {
      id: `node-${Date.now()}`,
      parentId: parentNodeId,
      data: { name: newNodeName } as T
    }
    
    // 找到父节点并添加新节点
    const addNodeToTree = (nodes: TreeNode<T>[]): TreeNode<T>[] => {
      if (!parentNodeId) {
        // 添加到根节点
        return [...nodes, newNode]
      }
      
      return nodes.map(node => {
        if (node.id === parentNodeId) {
          return { ...node, children: [...(node.children || []), newNode] }
        }
        if (node.children) {
          return { ...node, children: addNodeToTree(node.children) }
        }
        return node
      })
    }
    
    const updatedNodes = addNodeToTree(nodes)
    onNodesChange(updatedNodes)
    setShowAddNodeDialog(false)
    setParentNodeId(null)
    setNewNodeName('')
  }
  
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center space-x-2'>
          <Button variant='outline' size='sm' onClick={expandAllNodes}>Expand All</Button>
          <Button variant='outline' size='sm' onClick={collapseAllNodes}>Collapse All</Button>
        </div>
        <div className='relative w-64'>
          <Input
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='pr-10'
          />
          {searchTerm && (
            <Button
              variant='ghost'
              size='icon'
              className='absolute right-2 top-1/2 transform -translate-y-1/2'
              onClick={() => setSearchTerm('')}
            >
              <Trash2 size={16} />
            </Button>
          )}
        </div>
        <Dialog open={showAddNodeDialog} onOpenChange={setShowAddNodeDialog}>
          <DialogTrigger asChild>
            <Button variant='default'>Add Node</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Node</DialogTitle>
            </DialogHeader>
            <div className='space-y-4 py-4'>
              <div className='space-y-2'>
                <Label htmlFor='node-name'>Node Name</Label>
                <Input
                  id='node-name'
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  placeholder='Enter node name'
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant='outline' onClick={() => setShowAddNodeDialog(false)}>
                Cancel
              </Button>
              <Button variant='default' onClick={addNewNode} disabled={!newNodeName.trim()}>
                Add
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className='border rounded-lg p-4'>
        {filteredNodes.length === 0 ? (
          <div className='text-center py-8 text-muted-foreground'>No nodes found</div>
        ) : (
          <TreeNodes
            nodes={filteredNodes}
            onNodesChange={onNodesChange}
            renderNode={renderNode}
            expandedNodes={expandedNodes}
            toggleNodeExpansion={toggleNodeExpansion}
            editingNodeId={editingNodeId}
            editingNodeName={editingNodeName}
            setEditingNodeName={setEditingNodeName}
            saveEditingNode={saveEditingNode}
            cancelEditingNode={cancelEditingNode}
            deleteNode={deleteNode}
            startEditingNode={startEditingNode}
            setParentNodeId={setParentNodeId}
            setShowAddNodeDialog={setShowAddNodeDialog}
          />
        )}
      </div>
    </div>
  )
}

interface TreeNodesProps<T = any> {
  nodes: TreeNode<T>[]
  onNodesChange: (nodes: TreeNode<T>[]) => void
  renderNode: (node: TreeNode<T>) => React.ReactNode
  expandedNodes: Set<string>
  toggleNodeExpansion: (nodeId: string) => void
  editingNodeId: string | null
  editingNodeName: string
  setEditingNodeName: (name: string) => void
  saveEditingNode: () => void
  cancelEditingNode: () => void
  deleteNode: (nodeId: string) => void
  startEditingNode: (node: TreeNode<T>) => void
  setParentNodeId: (parentId: string | null) => void
  setShowAddNodeDialog: (show: boolean) => void
}

const TreeNodes: React.FC<TreeNodesProps> = ({ 
  nodes, 
  onNodesChange, 
  renderNode, 
  expandedNodes, 
  toggleNodeExpansion, 
  editingNodeId, 
  editingNodeName, 
  setEditingNodeName, 
  saveEditingNode, 
  cancelEditingNode, 
  deleteNode, 
  startEditingNode, 
  setParentNodeId, 
  setShowAddNodeDialog 
}) => {
  return (
    <ul className='space-y-1'>
      {nodes.map(node => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          onNodesChange={onNodesChange}
          renderNode={renderNode}
          expandedNodes={expandedNodes}
          toggleNodeExpansion={toggleNodeExpansion}
          editingNodeId={editingNodeId}
          editingNodeName={editingNodeName}
          setEditingNodeName={setEditingNodeName}
          saveEditingNode={saveEditingNode}
          cancelEditingNode={cancelEditingNode}
          deleteNode={deleteNode}
          startEditingNode={startEditingNode}
          setParentNodeId={setParentNodeId}
          setShowAddNodeDialog={setShowAddNodeDialog}
        />
      ))}
    </ul>
  )
}

interface TreeNodeComponentProps<T = any> {
  node: TreeNode<T>
  onNodesChange: (nodes: TreeNode<T>[]) => void
  renderNode: (node: TreeNode<T>) => React.ReactNode
  expandedNodes: Set<string>
  toggleNodeExpansion: (nodeId: string) => void
  editingNodeId: string | null
  editingNodeName: string
  setEditingNodeName: (name: string) => void
  saveEditingNode: () => void
  cancelEditingNode: () => void
  deleteNode: (nodeId: string) => void
  startEditingNode: (node: TreeNode<T>) => void
  setParentNodeId: (parentId: string | null) => void
  setShowAddNodeDialog: (show: boolean) => void
}

const TreeNodeComponent: React.FC<TreeNodeComponentProps> = ({ 
  node, 
  onNodesChange, 
  renderNode, 
  expandedNodes, 
  toggleNodeExpansion, 
  editingNodeId, 
  editingNodeName, 
  setEditingNodeName, 
  saveEditingNode, 
  cancelEditingNode, 
  deleteNode, 
  startEditingNode, 
  setParentNodeId, 
  setShowAddNodeDialog 
}) => {
  const isExpanded = expandedNodes.has(node.id)
  const hasChildren = node.children && node.children.length > 0
  const isEditing = editingNodeId === node.id
  
  const ref = useRef<HTMLDivElement>(null)
  
  // 拖拽相关
  const [{ isDragging }, drag] = useDrag<DragItem, void, { isDragging: boolean }>({
    type: 'tree-node',
    item: { id: node.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  })
  
  const [{ isOver, canDrop }, drop] = useDrop<DragItem, void, { isOver: boolean; canDrop: boolean }>({
    accept: 'tree-node',
    canDrop: (item) => item.id !== node.id,
    drop: (item) => {
      // 找到拖放位置
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      
      const middleY = rect.top + rect.height / 2
      const event = window.event as MouseEvent
      const positionY = event.clientY
      
      let position: 'before' | 'after' | 'inside' = 'inside'
      
      if (positionY < middleY - 10) {
        position = 'before'
      } else if (positionY > middleY + 10) {
        position = 'after'
      }
      
      const updatedNodes = moveNode(onNodesChange, item.id, node.id, position)
      onNodesChange(updatedNodes)
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  })
  
  drag(drop(ref))
  
  // 处理添加子节点
  const handleAddChildNode = () => {
    setParentNodeId(node.id)
    setShowAddNodeDialog(true)
  }
  
  // 处理编辑节点
  const handleEditNode = () => {
    startEditingNode(node)
  }
  
  // 处理删除节点
  const handleDeleteNode = () => {
    deleteNode(node.id)
  }
  
  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && isEditing) {
      saveEditingNode()
    } else if (e.key === 'Escape' && isEditing) {
      cancelEditingNode()
    }
  }
  
  return (
    <li ref={ref} className='relative'>
      <div
        className={cn(
          'flex items-center space-x-2 px-2 py-1.5 rounded-md hover:bg-accent/50 transition-colors',
          isDragging && 'opacity-50',
          (isOver && canDrop) && 'bg-blue-100 dark:bg-blue-900/30'
        )}
      >
        {/* 展开/折叠按钮 */}
        <Button
          variant='ghost'
          size='icon'
          className='size-5 p-0 hover:bg-transparent'
          onClick={() => toggleNodeExpansion(node.id)}
          disabled={!hasChildren}
        >
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )
          ) : (
            <span className='size-4' />
          )}
        </Button>
        
        {/* 节点内容 */}
        {isEditing ? (
          <div className='flex items-center space-x-2 flex-1'>
            <Input
              value={editingNodeName}
              onChange={(e) => setEditingNodeName(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className='h-8'
            />
            <Button variant='ghost' size='icon' onClick={saveEditingNode}>
              <Check size={16} />
            </Button>
            <Button variant='ghost' size='icon' onClick={cancelEditingNode}>
              <X size={16} />
            </Button>
          </div>
        ) : (
          <div className='flex items-center justify-between flex-1'>
            <div className='flex items-center space-x-2 flex-1'>
              <span className='flex-1'>{renderNode(node)}</span>
            </div>
            
            {/* 操作按钮 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant='ghost' size='icon' className='size-5 p-0'>
                  <MoreVertical size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem onClick={handleEditNode}>
                  <UserPen className='mr-2 size-16' /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleAddChildNode}>
                  <Plus className='mr-2 size-16' /> Add Child
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDeleteNode} className='text-destructive'>
                  <Trash2 className='mr-2 size-16' /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
      
      {/* 子节点 */}
      {hasChildren && isExpanded && (
        <div className='pl-8 border-l-2 border-gray-200 dark:border-gray-800 ml-4 mt-1 space-y-1'>
          <TreeNodes
            nodes={node.children}
            onNodesChange={onNodesChange}
            renderNode={renderNode}
            expandedNodes={expandedNodes}
            toggleNodeExpansion={toggleNodeExpansion}
            editingNodeId={editingNodeId}
            editingNodeName={editingNodeName}
            setEditingNodeName={setEditingNodeName}
            saveEditingNode={saveEditingNode}
            cancelEditingNode={cancelEditingNode}
            deleteNode={deleteNode}
            startEditingNode={startEditingNode}
            setParentNodeId={setParentNodeId}
            setShowAddNodeDialog={setShowAddNodeDialog}
          />
        </div>
      )}
      
      {/* 拖放指示器 */}
      {isOver && canDrop && (
        <div className='absolute left-0 right-0 h-0.5 bg-blue-500 dark:bg-blue-400 transform -translate-y-1/2' />
      )}
    </li>
  )
}

export default Tree