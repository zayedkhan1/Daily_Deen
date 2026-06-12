import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar' 
import Footer from './components/Footer'
import Quran from './pages/Quran'
import { TbRouteScan } from 'react-icons/tb'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Duas from './pages/Duas'
import Hadith from './pages/Hadith'
// import Prayer from './pages/Prayers'
import Prayers from './pages/Prayers'
import IslamicLectures from './pages/IslamicLectures'
import Jikir from './pages/Jikir'
import QuranTalks from './pages/QuranTalks'

function App() {

  return (
 
<>
<BrowserRouter>

   <Navbar></Navbar>
  
  <Routes>
      <Route path='/' element={<Home></Home>} > </Route>
      <Route path='/quran' element={<Quran></Quran>}> </Route>
      <Route path='/duas' element={<Duas></Duas>}> </Route>
      <Route path='/hadith' element={<Hadith></Hadith>}> </Route>
      <Route path='/prayers' element={<Prayers></Prayers>}> </Route>
      <Route path='/lectures' element={<IslamicLectures></IslamicLectures>}> </Route>
      <Route path='/jikir' element={<Jikir></Jikir>}> </Route>
      <Route path='/quran-talks' element={<QuranTalks></QuranTalks>}> </Route>
  </Routes>

     <Footer></Footer>
</BrowserRouter>
 
     
    </>
  )
}

export default App
