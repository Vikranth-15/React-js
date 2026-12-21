import { useState } from 'react'
import Home from "./components/Home"

import Contacts from './components/Contacts'

import Projects from './components/Projects'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Home/>
    <Contacts/>
    <Projects/>


    </>
  )
}

export default App
