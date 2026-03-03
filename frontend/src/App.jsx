import './App.css'
import Login from './components/Login'
import ChatContainer from './components/ChatContainer'

import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'

function App() {
  return(
    <Routes>
      <Route path='/' element={<Login />}></Route>
      <Route path='/chatContainer' element={<ChatContainer />}></Route>
    </Routes>
  )
}

export default App
