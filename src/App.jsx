import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Works from './components/Works'
import PhilosophyHub from './components/PhilosophyHub'
import Quotes from './components/Quotes'
import Timeline from './components/Timeline'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Works />
        <PhilosophyHub />
        <Quotes />
        <Timeline />
      </main>
      <Footer />
    </div>
  )
}

export default App
