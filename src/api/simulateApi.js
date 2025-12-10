export async function simulateWorkflow(workflow) {
  // Simulate API delay
  await new Promise((res) => setTimeout(res, 200))

  // Add timestamp header to logs
  const logs = [`Simulation run at ${new Date().toLocaleString()}`]

  const { nodes, edges } = workflow
  const byId = new Map(nodes.map((n) => [n.id, n]))

  // Find Start node
  const start = nodes.find((n) => n.type === 'start')
  if (!start) {
    return { logs: [...logs, 'Cannot run simulation: no Start node.'] }
  }

  let current = start
  const visited = new Set()

  // Traverse workflow until End or no outgoing edge
  while (current && !visited.has(current.id)) {
    visited.add(current.id)
    const cfg = current.config || {}

    switch (current.type) {
      case 'start':
        logs.push(`Start: ${cfg.title || 'Workflow Start'}`)
        break

      case 'task':
        logs.push(
          `Task: ${cfg.title || 'Task'} (Assignee: ${
            cfg.assignee || 'not set'
          })`,
        )
        break

      case 'approval':
        logs.push(
          `Approval: ${cfg.title || 'Approval'} (Role: ${
            cfg.approverRole || 'N/A'
          })`,
        )
        break

      case 'automated':
        logs.push(
          `Automated: ${cfg.actionId || 'no action selected'}`,
        )
        break

      case 'end':
        logs.push(`End: ${cfg.endMessage || 'Workflow complete'}`)
        break

      default:
        logs.push(`Visit ${current.id}`)
    }

    // Stop after End node
    if (current.type === 'end') break

    // Find next connected node
    const edge = edges.find((e) => e.source === current.id)
    if (!edge) break

    current = byId.get(edge.target)
  }

  return { logs }
}
