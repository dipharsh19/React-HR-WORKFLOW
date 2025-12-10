import React, { useEffect, useState } from 'react'
import Sidebar from '../layout/Sidebar'
import WorkflowCanvas from './WorkflowCanvas'
import NodeDetailsPanel from '../layout/NodeDetailsPanel'
import TestPanel from '../layout/TestPanel'
import { useWorkflowStore } from '../../hooks/useWorkflowStore'
import { fetchAutomations } from '../../api/automationsApi'
import { simulateWorkflow } from '../../api/simulateApi'

function Designer() {
  const {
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
  } = useWorkflowStore()

  const [automations, setAutomations] = useState([])
  const [testLogs, setTestLogs] = useState([])
  const [testErrors, setTestErrors] = useState([])
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    fetchAutomations().then(setAutomations)
  }, [])

  const handleDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  const handleAddNodeAtPosition = (type, position) => {
    addNode(type, position)
  }

  const handleTestWorkflow = async () => {
    const validationErrors = validateWorkflow()
    setTestErrors(validationErrors)

    if (validationErrors.length > 0) {
      setTestLogs([])
      return
    }

    setIsRunning(true)
    try {
      const payload = serializeWorkflow()
      const res = await simulateWorkflow(payload)
      setTestLogs(res.logs || ['Simulation finished.'])
    } finally {
      setIsRunning(false)
    }
  }

  const selectedNode = getSelectedNode()

  return (
    <div className="app-root">
      <Sidebar onAddNode={addNode} onDragStart={handleDragStart} />

      <div className="layout-main">
        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeSelect={setSelectedNodeId}
          onAddNodeAtPosition={handleAddNodeAtPosition}
        />

        <div className="right-panel">
          <NodeDetailsPanel
            node={selectedNode}
            onUpdateConfig={(updater) =>
              selectedNode && updateNodeConfig(selectedNode.id, updater)
            }
            automations={automations}
          />
          <TestPanel
            onTest={handleTestWorkflow}
            logs={testLogs}
            errors={testErrors}
            isRunning={isRunning}
          />
        </div>
      </div>
    </div>
  )
}

export default Designer
