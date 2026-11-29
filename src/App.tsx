import './App.css'
import MainVA from './components/MainVA.tsx'
import VAPortfolio from './components/VAPortfolio.tsx'

function App() {
  // Simple path-based routing (no router dependency needed)
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase()
  const isVAPortfolio = path === '/va-portfolio'

  return (
    <div >
      {isVAPortfolio ? <VAPortfolio /> : <MainVA />}
    </div>
  )
}

export default App
