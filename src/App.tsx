import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { themeStorageKey } from './data/siteContent'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import PropertiesPage from './pages/PropertiesPage'
import ServicesPage from './pages/ServicesPage'
import './App.css'

function ScrollToTop() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView()
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash, pathname])

  return null
}

function RoutedSite({
  isDark,
  isThemeSwitching,
  onThemeToggle,
}: {
  isDark: boolean
  isThemeSwitching: boolean
  onThemeToggle: () => void
}) {
  return (
    <div
      className={isThemeSwitching ? 'site-shell theme-switching' : 'site-shell'}
      data-theme={isDark ? 'dark' : 'light'}
    >
      <ScrollToTop />
      <SiteHeader isDark={isDark} onThemeToggle={onThemeToggle} />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ServicesPage />} path="/services" />
        <Route element={<PropertiesPage />} path="/properties" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
      <SiteFooter />
    </div>
  )
}

function App() {
  const [isDark, setIsDark] = useState(
    () => window.localStorage.getItem(themeStorageKey) === 'dark',
  )
  const [isThemeSwitching, setIsThemeSwitching] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(themeStorageKey, isDark ? 'dark' : 'light')
  }, [isDark])

  function onThemeToggle() {
    setIsThemeSwitching(true)
    setIsDark((current) => !current)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setIsThemeSwitching(false))
    })
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RoutedSite
        isDark={isDark}
        isThemeSwitching={isThemeSwitching}
        onThemeToggle={onThemeToggle}
      />
    </BrowserRouter>
  )
}

export default App
