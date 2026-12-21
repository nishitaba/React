import {Routes, Route, Navigate, Outlet} from "react-router-dom"

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Radio from "./pages/Radio";
import About from "./pages/About";

import './App.css'

function Layout()
{
  return (
    <>
      <Header/>
      <div className="main-container">
        <Sidebar/>
        <div className="content">
          <Outlet/>
        </div>
      </div>
      <Footer/>
    </>
  )
}
function App() {
    return(
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Navigate to="/login" replace/>}/>
          <Route path="login" element={<Login/>}/>
          <Route path="radio" element={<Radio/>}/>
          <Route path="about" element={<About/>}/>
        </Route>
      </Routes>
    );
}

export default App
