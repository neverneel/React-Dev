import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username : "neverneel",
    age : 21
  }

  let newArr = [1, 2, 3]
  return (
    <>
     <h1 className='bg-green-400 text-white p-4 text-center rounded-2xl '>Tailwind</h1>
     <Card username="Redbull" />
    </>
  )
}

export default App
