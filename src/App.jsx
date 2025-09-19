
import './App.css'
import NavBar from './components/navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home'
import About from './components/about'
import '../src/style.css/about.css'
import '../src/style.css/addstudent.css'


import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import { Container, Title } from "@mantine/core";


function App() {


  return (
    <>
      <NavBar></NavBar>
      <Routes>
        <Route path='/home' element={<Home />}></Route>
         <Route path='/students' element={<StudentList />}></Route> 
        {/* <Route path='/addstudents' element={<AddStudents />}></Route>  */}
        <Route path='/about' element={<About />}></Route>
      </Routes>






    </>
  )
}

export default App
