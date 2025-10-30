export interface TreeNode<T = any> {
  id: string
  parentId?: string
  children?: TreeNode<T>[]
  data: T
}

// 辅助函数：将扁平的树节点数组转换为嵌套结构
export const buildTree = <T = any>(nodes: TreeNode<T>[]): TreeNode<T>[] => {
  const nodeMap = new Map<string, TreeNode<T>>()
  const rootNodes: TreeNode<T>[] = []

  // 首先将所有节点存入映射
  nodes.forEach(node => {
    nodeMap.set(node.id, { ...node, children: [] })
  })

  // 然后构建树结构
  nodes.forEach(node => {
    const currentNode = nodeMap.get(node.id)!
    if (node.parentId) {
      const parentNode = nodeMap.get(node.parentId)
      if (parentNode) {
        parentNode.children?.push(currentNode)
      } else {
        // 如果父节点不存在，将当前节点作为根节点
        rootNodes.push(currentNode)
      }
    } else {
      // 没有parentId的节点作为根节点
      rootNodes.push(currentNode)
    }
  })

  return rootNodes
}

// 辅助函数：将嵌套的树结构转换为扁平数组
export const flattenTree = <T = any>(nodes: TreeNode<T>[], parentId?: string): TreeNode<T>[] => {
  return nodes.reduce<TreeNode<T>[]>((acc, node) => {
    const flatNode = { ...node, parentId }
    return [...acc, flatNode, ...flattenTree(node.children || [], node.id)]
  }, [])
}

// 辅助函数：移动节点
export const moveNode = <T = any>(
  nodes: TreeNode<T>[],
  sourceId: string,
  targetId: string,
  position: 'before' | 'after' | 'inside'
): TreeNode<T>[] => {
  // 首先将树扁平化为数组
  const flatNodes = flattenTree(nodes)
  
  // 找到源节点和目标节点
  const sourceNode = flatNodes.find(n => n.id === sourceId)
  const targetNode = flatNodes.find(n => n.id === targetId)
  
  if (!sourceNode || !targetNode) {
    return nodes
  }
  
  // 创建新的节点数组，移除源节点
  const newFlatNodes = flatNodes.filter(n => n.id !== sourceId)
  
  // 根据位置将源节点插入到新位置
  const targetIndex = newFlatNodes.findIndex(n => n.id === targetId)
  
  if (position === 'inside') {
    // 如果是插入到目标节点内部，需要更新源节点的parentId
    sourceNode.parentId = targetId
    newFlatNodes.splice(targetIndex + 1, 0, sourceNode)
  } else if (position === 'before') {
    // 如果是插入到目标节点之前，源节点的parentId应该与目标节点相同
    sourceNode.parentId = targetNode.parentId
    newFlatNodes.splice(targetIndex, 0, sourceNode)
  } else if (position === 'after') {
    // 如果是插入到目标节点之后，源节点的parentId应该与目标节点相同
    sourceNode.parentId = targetNode.parentId
    newFlatNodes.splice(targetIndex + 1, 0, sourceNode)
  }
  
  // 重新构建树结构
  return buildTree(newFlatNodes)
}

// 辅助函数：过滤树节点
export const filterTree = <T = any>(
  nodes: TreeNode<T>[],
  predicate: (node: TreeNode<T>) => boolean,
  keepParent = true
): TreeNode<T>[] => {
  return nodes
    .map(node => {
      const filteredChildren = filterTree(node.children || [], predicate, keepParent)
      const matchesPredicate = predicate(node)
      
      if (matchesPredicate || (keepParent && filteredChildren.length > 0)) {
        return { ...node, children: filteredChildren }
      }
      
      return null
    })
    .filter((node): node is TreeNode<T> => node !== null)
}