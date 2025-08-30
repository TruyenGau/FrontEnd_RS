
import './App.css'
import Nav from './components/Nav'
import AuthButtons from './components/AuthButtons'
import Header from './components/Header'
import Trending from './components/Trending'
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <div className='grid md:grid-cols-5'>
      <Nav />
      <main className='py-12 px-6 md:col-span-4 bg-cyan-50'>
        <AuthButtons />
        <Header />
        <Outlet />
      </main>

    </div>
  )
}

export default App
