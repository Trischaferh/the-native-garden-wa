import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Plants from './pages/Plants'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'

import Header from './components/Header'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<Plants />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App