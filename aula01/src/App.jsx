import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Inicial from './pages/Inicial'
import Adicao from './pages/Adicao'
import Subtracao from './pages/Subtracao'
import Divisao from './pages/Divisao'
import Multiplicacao from './pages/Multiplicacao'
import Menu from './components/Menu'

const App = () => {
  return (
    <BrowserRouter>
    <Menu/>
      <Routes>
        <Route path='/' element={<Inicial />} />
        <Route path='/adicao' element={<Adicao />} />
        <Route path='/subtracao' element={<Subtracao />} />
        <Route path='/divisao' element={<Divisao />} />
        <Route path='/multiplicacao' element={<Multiplicacao />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App