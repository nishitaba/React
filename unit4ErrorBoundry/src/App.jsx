import BC from './BC'
import ErrorBoundary from './ErrorBoundary'
import './App.css'

function Header()
{
  return(
    <h1> Student Management System</h1>
  );
}
function Footer()
{
  return(
    <h1>Thank you</h1>
  );
}
function App() {
   return (
    <>
      <Header></Header>
      <ErrorBoundary>
        <BC></BC>
      </ErrorBoundary>
      <Footer></Footer>
    </>
  );
}

export default App
