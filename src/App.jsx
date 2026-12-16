import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ViewStudents from './Pages/ViewStudents'
import Demo from './Pages/Demo'
import { BrowserRouter, Link, Route, Router, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import Courses from './Pages/Courses'
import Products from './Pages/Products'
import User from './Pages/User'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Student from './Pages/Student'
import AdminDashBoard from './Pages/AdminDashBoard'
import AddCourse from './Pages/AddCourse'
import Update from './Pages/Update'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <h1>JSON Server and JSON Database</h1> */}

     <BrowserRouter>

        <Navbar/>
        
     
       <Routes>
        <Route path='' element={<Home/>}></Route>
        <Route path='/students' element={<Student/>}></Route>

        {/* 
        <Route path='/products' element={<Products/>}></Route>
        <Route path='/users' element={<User/>}></Route> */}

        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
        <Route path='/courses' element={<Courses/>}></Route>
        <Route path='/AdminDashBoard' element={<AdminDashBoard/>} ></Route>
        <Route path='/addcourse' element={<AddCourse/>}></Route>
        <Route path='/update/:id' element={<Update/>}></Route>
      
       </Routes>
     </BrowserRouter>
     {/* <ViewStudents/>
     <Demo/> */}
    </>
  )
}

export default App
