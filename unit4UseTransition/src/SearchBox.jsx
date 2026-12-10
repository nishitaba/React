import {useState,useTransition} from 'react'
export default function SearchBox()
{
    const [text,setText] = useState('');
    const [result,setResult]=useState('');
    const [isPending,startTransition]=useTransition();

    const handleChange=(e)=>{
        setText(e.target.value);

        startTransition(()=>
        {
            setResult(e.target.value);
        });
    }

    return(
        <div>
            <input value={text} onChange={handleChange}/>
            {
                isPending?<p>Loading...</p>:<p>Search Result {result}</p>
            }
        </div>
    );
}