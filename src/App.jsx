import { useState } from 'react'
import ResidualVisualizer from './components/ResidualVisualizer'

function App() {
  return (
    <>
      <header style={{ marginBottom: '3rem' }}>
        <h1>Residual Plot Analysis</h1>
        <p>Analyze model fit quality by examining the path of residuals</p>
      </header>
      <main>
        <ResidualVisualizer />
      </main>
      <footer style={{ marginTop: '4rem', color: '#64748b', fontSize: '0.9rem' }}>
        <p>Good residuals should be random noise. Patterns indicate a bad fit.</p>
      </footer>
    </>
  )
}

export default App
