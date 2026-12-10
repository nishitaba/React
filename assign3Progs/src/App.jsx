import {useSelector, useDispatch} from 'react-redux';
import {increment,decrement,reset} from './redux/counterSlice';
export default function App(){
    const count = useSelector (
        (state)=>state.counter.value
    );
    const dispatch = useDispatch();
    return(

        <div>
            <h1>Redux Toolkit Counter</h1>
            <h2>Count:{count}</h2>
            <button onClick={()=>dispatch(increment())}>Increment</button>
            <button onClick={()=>dispatch(decrement())}>Decrement</button>
            <button onClick={()=>dispatch(reset())}>Dispatch</button>
        </div>
    );
}