import React from 'react'
import { NODE_TYPES } from '../../models/nodeModels'

function KeyValueList({ value, onChange, label }) {
  const list = value || []

  const updateRow = (index, key, newVal) => {
    const updated = list.map((row, i) =>
      i === index ? { ...row, [key]: newVal } : row,
    )
    onChange(updated)
  }

  const addRow = () => {
    onChange([...(list || []), { key: '', value: '' }])
  }

  const removeRow = (index) => {
    onChange(list.filter((_, i) => i !== index))
  }

  return (
    <div className="field-group">
      <span className="field-label">{label}</span>
      {list.map((row, idx) => (
        <div className="key-value-row" key={idx}>
          <input
            className="field-input"
            type="text"
            placeholder="Key"
            value={row.key}
            onChange={(e) => updateRow(idx, 'key', e.target.value)}
          />
          <input
            className="field-input"
            type="text"
            placeholder="Value"
            value={row.value}
            onChange={(e) => updateRow(idx, 'value', e.target.value)}
          />
          <button
            className="small-button danger"
            type="button"
            onClick={() => removeRow(idx)}
          >
            ✕
          </button>
        </div>
      ))}
      <button className="small-button" type="button" onClick={addRow}>
        + Add
      </button>
    </div>
  )
}

function NodeDetailsPanel({ node, onUpdateConfig, automations }) {
  if (!node) {
    return (
      <div className="right-panel-section" style={{ flex: 1 }}>
        <h3>Configuration</h3>
        <p style={{ fontSize: 13, color: '#6b7280' }}>
          Select a node to edit its properties.
        </p>
      </div>
    )
  }

  const { type, config } = node.data
  const update = (partial) => {
    onUpdateConfig((prev) => ({ ...prev, ...partial }))
  }

  const renderStart = () => (
    <>
      <div className="field-group">
        <label className="field-label">Start title</label>
        <input
          className="field-input"
          type="text"
          value={config.title || ''}
          onChange={(e) => update({ title: e.target.value })}
        />
      </div>
      <KeyValueList
        label="Metadata (optional)"
        value={config.metadata}
        onChange={(val) => update({ metadata: val })}
      />
    </>
  )

  const renderTask = () => (
    <>
      <div className="field-group">
        <label className="field-label">Title *</label>
        <input
          className="field-input"
          type="text"
          value={config.title || ''}
          onChange={(e) => update({ title: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label className="field-label">Description</label>
        <textarea
          className="field-textarea"
          value={config.description || ''}
          onChange={(e) => update({ description: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label className="field-label">Assignee</label>
        <input
          className="field-input"
          type="text"
          value={config.assignee || ''}
          onChange={(e) => update({ assignee: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label className="field-label">Due date</label>
        <input
          className="field-input"
          type="date"
          value={config.dueDate || ''}
          onChange={(e) => update({ dueDate: e.target.value })}
        />
      </div>
      <KeyValueList
        label="Custom fields"
        value={config.customFields}
        onChange={(val) => update({ customFields: val })}
      />
    </>
  )

  const renderApproval = () => (
    <>
      <div className="field-group">
        <label className="field-label">Title</label>
        <input
          className="field-input"
          type="text"
          value={config.title || ''}
          onChange={(e) => update({ title: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label className="field-label">Approver role</label>
        <select
          className="field-select"
          value={config.approverRole || 'Manager'}
          onChange={(e) => update({ approverRole: e.target.value })}
        >
          <option>Manager</option>
          <option>HRBP</option>
          <option>Director</option>
          <option>HR Admin</option>
        </select>
      </div>
      <div className="field-group">
        <label className="field-label">Auto-approve threshold</label>
        <input
          className="field-input"
          type="number"
          value={config.autoApproveThreshold ?? 0}
          onChange={(e) =>
            update({ autoApproveThreshold: Number(e.target.value) || 0 })
          }
        />
      </div>
    </>
  )

  const renderAutomated = () => {
    const options = automations || []
    const selected = options.find((a) => a.id === config.actionId)
    const params = selected?.params || []

    const updateParam = (name, value) => {
      update({
        params: {
          ...(config.params || {}),
          [name]: value,
        },
      })
    }

    return (
      <>
        <div className="field-group">
          <label className="field-label">Title</label>
          <input
            className="field-input"
            type="text"
            value={config.title || ''}
            onChange={(e) => update({ title: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Action</label>
          <select
            className="field-select"
            value={config.actionId || ''}
            onChange={(e) => update({ actionId: e.target.value, params: {} })}
          >
            <option value="">-- Select action --</option>
            {options.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        </div>
        {selected && (
          <div className="field-group">
            <label className="field-label">Action parameters</label>
            {params.map((p) => (
              <div key={p} className="field-group">
                <span className="field-label">{p}</span>
                <input
                  className="field-input"
                  type="text"
                  value={config.params?.[p] || ''}
                  onChange={(e) => updateParam(p, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}
      </>
    )
  }

  const renderEnd = () => (
    <>
      <div className="field-group">
        <label className="field-label">End message</label>
        <input
          className="field-input"
          type="text"
          value={config.endMessage || ''}
          onChange={(e) => update({ endMessage: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label className="field-label">
          <input
            type="checkbox"
            checked={!!config.summaryFlag}
            onChange={(e) => update({ summaryFlag: e.target.checked })}
            style={{ marginRight: 6 }}
          />
          Include in summary
        </label>
      </div>
    </>
  )

  let title = 'Node Configuration'
  if (type === NODE_TYPES.START) title = 'Start Node'
  if (type === NODE_TYPES.TASK) title = 'Task Node'
  if (type === NODE_TYPES.APPROVAL) title = 'Approval Node'
  if (type === NODE_TYPES.AUTOMATED) title = 'Automated Step'
  if (type === NODE_TYPES.END) title = 'End Node'

  return (
    <div className="right-panel-section" style={{ flex: 1, overflowY: 'auto' }}>
      <h3>{title}</h3>
      {type === NODE_TYPES.START && renderStart()}
      {type === NODE_TYPES.TASK && renderTask()}
      {type === NODE_TYPES.APPROVAL && renderApproval()}
      {type === NODE_TYPES.AUTOMATED && renderAutomated()}
      {type === NODE_TYPES.END && renderEnd()}
    </div>
  )
}

export default NodeDetailsPanel
