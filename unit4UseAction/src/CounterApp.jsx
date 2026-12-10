import {useActionState} from 'react'
export default function CounterApp()
{
    async function increment(prevCount)
    {
        await new Promise(resolve=>setTimeout(resolve,3000));
        return prevCount+1;
    }
    const[count,formAction,isPending] = useActionState(increment,1);

    return(
        <form action={formAction}>
            <p>Count: {count} </p>
            <button disabled={isPending}>
                {
                    isPending?' Incrementing...': 'Increment'
                }
            </button>
        </form>
    );
}