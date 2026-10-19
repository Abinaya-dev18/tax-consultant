import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatWhatsApp from './components/FloatWhatsApp.jsx'
import PageTransition from './components/PageTransition.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Courses from './pages/Courses.jsx'
import Packages from './pages/Packages.jsx'
import Careers from './pages/Careers.jsx'
import Registration from './pages/Registration.jsx'
import Contact from './pages/Contact.jsx'
import ClientLogin from './pages/ClientLogin.jsx'
import ClientRegister from './pages/ClientRegister.jsx'
import StudentLogin from './pages/StudentLogin.jsx'
import StudentRegister from './pages/StudentRegister.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <Header />
      <ScrollToTop />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
            <Route path="/courses" element={<PageTransition><Courses /></PageTransition>} />
            <Route path="/packages" element={<PageTransition><Packages /></PageTransition>} />
            <Route path="/careers" element={<PageTransition><Careers /></PageTransition>} />
            <Route path="/registration" element={<PageTransition><Registration /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/client/login" element={<PageTransition><ClientLogin /></PageTransition>} />
            <Route path="/client/register" element={<PageTransition><ClientRegister /></PageTransition>} />
            <Route path="/student/login" element={<PageTransition><StudentLogin /></PageTransition>} />
            <Route path="/student/register" element={<PageTransition><StudentRegister /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatWhatsApp />
    </>
  )
}
