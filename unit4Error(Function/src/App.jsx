import {ErrorBoundary} from "react-error-boundary";
import Student from "./Student";
import ErrorFallback from "./ErrorFallback";
import './App.css'

function Header(){
  return <h1>Student Management System</h1>;
}

function Footer(){
  return <h3>Thank you</h3>;
}
function App() {

  return (
    <>
      <Header></Header>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Student/>
      </ErrorBoundary>
      <Footer/>
    </>
  )
}

export default App
