import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import Mainroutes from './routes/Mainroutes'
import Nav from './components/Nav'
import { asynccurrentuser } from './store/actions/userActions'

const App = () => {
  const dispatch = useDispatch()
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    dispatch(asynccurrentuser())
  }, [dispatch])

  useEffect(() => {
    document.documentElement.style.colorScheme = theme
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div
      className={
        theme === 'dark'
          ? 'theme-shell min-h-screen bg-slate-950 text-slate-100'
          : 'theme-shell min-h-screen bg-slate-100 text-slate-900'
      }
    >
      <Nav theme={theme} setTheme={setTheme} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Mainroutes />
      </main>
    </div>
  )
}

export default App