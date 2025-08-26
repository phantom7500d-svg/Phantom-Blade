import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
return (
  <div className="App">
    <h1>¡Hola Phantom! Mi primer sitio web en Vite 😎</h1>
    <p>Esto es editable en tiempo real con Neovim.</p>
  </div>
)

}

export default App
