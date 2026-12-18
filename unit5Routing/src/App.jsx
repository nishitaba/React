import {BrowserRouter , Route , Routes , Link} from 'react-router-dom'
import './App.css'

function Home()
  {
    return (<h1>Home Page</h1>);
  }
  function Contact()
  {
    return(<h1>Contact Page</h1>);
  }
  function AboutUs()
  {
    return(<h1>About Page</h1>);
  }
function App() {

 
  return (
    
      <BrowserRouter>
        <nav>
          <Link to="/home">Home</Link>|
          <Link to="/contact">Contact</Link>|
          <Link to="/about">AboutUs</Link>
        </nav>

        <Routes>
          <Route path="/home" element={<Home/>}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
          <Route path="/about" element={<AboutUs/>}></Route>
        </Routes>
      </BrowserRouter>
    
  )
}

export default App
