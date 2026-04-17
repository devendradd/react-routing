import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Careers from './components/Careers'
import Contact from './components/Contact'

function App() {
  const [userId, setUserId] = useState('')

  return (
    <>
      <h1>Hello from react routing</h1>
      <BrowserRouter>
        <nav>
          <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
            <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
            <Link to="/about" style={{ marginRight: '10px' }}>About</Link>
            <Link to="/careers" style={{ marginRight: '10px' }}>Careers</Link>
            <Link to={`/contact/${userId}`} style={{ marginRight: '10px' }}>Contact</Link>
          </nav>
        </nav>

        <Routes>
          {/* //route */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact/:userId" element={<Contact />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App