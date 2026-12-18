import {Suspense} from 'react'
import Student from './Student'
import './App.css'

function App() {

  return (
    <Suspense fallback={<h2>Loading Student Details</h2>}>
        <Student></Student>
    </Suspense>
  
  );
}

export default App
