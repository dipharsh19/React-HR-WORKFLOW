export const NODE_TYPES = {
  START: 'start',
  TASK: 'task',
  APPROVAL: 'approval',
  AUTOMATED: 'automated',
  END: 'end',
}

export function createDefaultConfig(type) {
  switch (type) {
    case NODE_TYPES.START:
      return { title: 'Workflow Start', metadata: [] }

    case NODE_TYPES.TASK:
      return {
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: [],
      }

    case NODE_TYPES.APPROVAL:
      return {
        title: 'New Approval',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      }

    case NODE_TYPES.AUTOMATED:
      return {
        title: 'Automated Step',
        actionId: '',
        params: {},
      }

    case NODE_TYPES.END:
      return {
        endMessage: 'End',
        summaryFlag: true,
      }

    default:
      return {}
  }
}

export function makeNodeLabel(type, config) {
  switch (type) {
    case NODE_TYPES.START:
      return config.title || 'Start'
    case NODE_TYPES.TASK:
      return config.title || 'Task'
    case NODE_TYPES.APPROVAL:
      return config.title || 'Approval'
    case NODE_TYPES.AUTOMATED:
      return config.title || 'Automated'
    case NODE_TYPES.END:
      return config.endMessage || 'End'
    default:
      return 'Node'
  }
}

export function getNodeStyle(type) {
  switch (type) {
    case NODE_TYPES.START:
      return { border: '2px solid #22c55e', background: '#f0fdf4' } // green
    case NODE_TYPES.TASK:
      return { border: '2px solid #3b82f6', background: '#eff6ff' } // blue
    case NODE_TYPES.APPROVAL:
      return { border: '2px solid #a855f7', background: '#faf5ff' } // purple
    case NODE_TYPES.AUTOMATED:
      return { border: '2px solid #f97316', background: '#fff7ed' } // orange
    case NODE_TYPES.END:
      return { border: '2px solid #ef4444', background: '#fef2f2' } // red
    default:
      return { border: '1px solid #111827', background: '#ffffff' }
  }
}
