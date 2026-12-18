import {createContext, use} from 'react';
import './App.css'
const MyContext = createContext();

function Student(){
  const name = use(MyContext);
  return <h2>Welcome {name}</h2>;
}
function App() {
  return (
   <MyContext.Provider value="Nishita">
    <Student></Student>
   </MyContext.Provider>
  )
}

export default App
