import './App.css'
import {useFormStatus} from 'react-dom'

function SubmitButton()
{
  const {pending} = useFormStatus();
  return(
    <button disable={pending}>
      {pending ? 'submitting...':'submit'}
    </button>
  );
}
function App() {
    async function handleFormAction(formData)
    {
      await new Promise((resolve)=>setTimeout(resolve,2000));
      alert(`submitted: ${formData.get('nm')}`);
    }
  
  return (
    
      <form action={handleFormAction}>
        <input type='text' name='nm' placeHolder="Enter your name"/>
        <SubmitButton></SubmitButton>
      </form>
  
  )
}

export default App
