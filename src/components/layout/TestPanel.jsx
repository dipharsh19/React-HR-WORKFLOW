import React from 'react'

function TestPanel({ onTest, logs, errors, isRunning }) {
  return (
    <div className="right-panel-section">
      <h3>Workflow Test / Sandbox</h3>

      {errors && errors.length > 0 && (
        <div className="test-panel-errors">
          <strong>Validation issues:</strong>
          <ul style={{ paddingLeft: 18, marginTop: 4 }}>
            {errors.map((e, idx) => (
              <li key={idx}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="test-panel-log">
        {logs && logs.length > 0 ? (
          logs.map((log, idx) => <div key={idx}>{log}</div>)
        ) : (
          <div style={{ color: '#9ca3af' }}>No simulation run yet.</div>
        )}
      </div>

      <div className="test-panel-actions">
        <button
          className="test-panel-button"
          type="button"
          onClick={onTest}
          disabled={isRunning}
        >
          {isRunning ? 'Running...' : 'Test Workflow'}
        </button>
      </div>
    </div>
  )
}

export default TestPanel
