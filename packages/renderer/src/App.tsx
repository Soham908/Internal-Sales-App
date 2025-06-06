import { Route, Routes } from 'react-router-dom'
import Homepage from './Homepage'
import './index.css'
import Navbar from './components/Navbar'
import AnimatedLogo from './components/AnimatedLogo'

function App() {

  return (
    <div className='root-container'>
      <Navbar />
      <AnimatedLogo />
      <Routes>
        <Route path='/' element={<Homepage />} />
      </Routes>
      {/* <Homepage /> */}
    </div>
  )
}

export default App
