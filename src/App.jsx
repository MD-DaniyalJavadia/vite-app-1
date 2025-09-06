import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Navbar from './components/Navbar'
import About from './components/About'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import FormUtilis from './components/FormUtilis'
import NewsItem from './components/NewsItem'
import NewsMain from './components/NewsMain'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Navbar title={'React'} />
          <Routes>
            <Route path="/"element={<FormUtilis FormHeading={'Form:'}/>}></Route>
            <Route path='/about' element={<About/>}></Route>
            <Route path='/news'element={<NewsMain/>}></Route>

          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
