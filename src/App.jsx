import React from 'react'
import { ReactFlowProvider } from 'reactflow'
import Designer from './components/workflow/Designer'
import 'reactflow/dist/style.css'
import './index.css'

function App() {
  return (
    <ReactFlowProvider>
      <Designer />
    </ReactFlowProvider>
  )
}

export default App
