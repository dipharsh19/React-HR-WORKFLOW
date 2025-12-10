import React from 'react'
import { NODE_TYPES } from '../../models/nodeModels'

function Sidebar({ onAddNode, onDragStart }) {
  return (
    <div className="sidebar">
      <h2>Tredence HR Workflow</h2>
      <p>Drag nodes to the canvas, or click to add.</p>

      <div
        className="node-button"
        draggable
        onDragStart={(e) => onDragStart(e, NODE_TYPES.START)}
        onClick={() => onAddNode(NODE_TYPES.START)}
      >
        <span className="icon">🟢</span>
        Start Node
      </div>

      <div
        className="node-button"
        draggable
        onDragStart={(e) => onDragStart(e, NODE_TYPES.TASK)}
        onClick={() => onAddNode(NODE_TYPES.TASK)}
      >
        <span className="icon">📄</span>
        Task Node
      </div>

      <div
        className="node-button"
        draggable
        onDragStart={(e) => onDragStart(e, NODE_TYPES.APPROVAL)}
        onClick={() => onAddNode(NODE_TYPES.APPROVAL)}
      >
        <span className="icon">✔</span>
        Approval Node
      </div>

      <div
        className="node-button"
        draggable
        onDragStart={(e) => onDragStart(e, NODE_TYPES.AUTOMATED)}
        onClick={() => onAddNode(NODE_TYPES.AUTOMATED)}
      >
        <span className="icon">⚙</span>
        Automated Step
      </div>

      <div
        className="node-button"
        draggable
        onDragStart={(e) => onDragStart(e, NODE_TYPES.END)}
        onClick={() => onAddNode(NODE_TYPES.END)}
      >
        <span className="icon">🔴</span>
        End Node
      </div>
    </div>
  )
}

export default Sidebar
