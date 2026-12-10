import {Suspense,lazy} from 'react';


const Fruits=lazy(()=>import('./Fruits.jsx'));
export default function App()
{
  return(
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Fruits></Fruits>
      </Suspense>
    </div>
  );
}