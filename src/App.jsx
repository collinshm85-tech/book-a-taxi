import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './pages/About'
import BookRide from './pages/BookRide'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import { useEffect } from 'react'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<BookRide />} />
          <Route path="*" element={
            <section className="container page">
              <h1>Page not found</h1>
              <Link className="button button-primary" to="/">Back to Home</Link>
            </section>
          } />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-content">
          <strong>Book_A_Taxi</strong>
          <span>Fullstack Academy demo project</span>
        </div>
      </footer>
    </>
  )
}

export default App
