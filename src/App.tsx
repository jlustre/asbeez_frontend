import { BrowserRouter, Routes, Route } from 'react-router-dom'

function HomePage() {
  return <h1 className="text-2xl font-semibold">AsBeez</h1>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
