import { useState, useCallback } from 'react'
import { addEdge, applyEdgeChanges, applyNodeChanges } from 'reactflow'
import { createDefaultConfig, makeNodeLabel, getNodeStyle } from '../models/nodeModels'

let idCounter = 1
const nextId = () => `node_${idCounter++}`

export function useWorkflowStore() {
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [selectedNodeId, setSelectedNodeId] = useState(null)

  const onNodesChange = useCallback((changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds))
  }, [])

  const onEdgesChange = useCallback((changes) => {
    setEdges((eds) => applyEdgeChanges(changes, eds))
  }, [])

  const onConnect = useCallback((connection) => {
    setEdges((eds) => addEdge(connection, eds))
  }, [])

  const addNode = useCallback((type, position) => {
    setNodes((nds) => {
      const config = createDefaultConfig(type)
      const label = makeNodeLabel(type, config)
      const pos = position || { x: 250, y: 80 + nds.length * 80 }

      const newNode = {
        id: nextId(),
        type: 'default',
        position: pos,
        data: { type, label, config },
        style: getNodeStyle(type),
      }

      return nds.concat(newNode)
    })
  }, [])

  const updateNodeConfig = useCallback((id, updater) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id !== id) return node
        const oldConfig = node.data?.config || {}
        const newConfig = updater(oldConfig)
        return {
          ...node,
          data: {
            ...node.data,
            config: newConfig,
            label: makeNodeLabel(node.data.type, newConfig),
          },
        }
      }),
    )
  }, [])

  const getSelectedNode = useCallback(() => {
    return nodes.find((n) => n.id === selectedNodeId) || null
  }, [nodes, selectedNodeId])

  const serializeWorkflow = useCallback(() => {
    return {
      nodes: nodes.map((n) => ({
        id: n.id,
        type: n.data.type,
        position: n.position,
        config: n.data.config,
      })),
      edges: edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
      })),
    }
  }, [nodes, edges])

  const validateWorkflow = useCallback(() => {
    const errors = []
    const startNodes = nodes.filter((n) => n.data.type === 'start')
    const endNodes = nodes.filter((n) => n.data.type === 'end')

    if (startNodes.length === 0) errors.push('Workflow must have a Start node.')
    if (startNodes.length > 1) errors.push('Workflow can only have one Start node.')
    if (endNodes.length === 0) errors.push('Workflow must have at least one End node.')

    edges.forEach((e) => {
      const target = nodes.find((n) => n.id === e.target)
      const source = nodes.find((n) => n.id === e.source)
      if (target && target.data.type === 'start') {
        errors.push('Start node cannot have incoming connections.')
      }
      if (source && source.data.type === 'end') {
        errors.push('End node cannot have outgoing connections.')
      }
    })

    return errors
  }, [nodes, edges])

  return {
    nodes,
    edges,
    selectedNodeId,
    setSelectedNodeId,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeConfig,
    getSelectedNode,
    serializeWorkflow,
    validateWorkflow,
  }
}
