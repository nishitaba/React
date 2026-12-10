import {Suspense} from 'react';
import Fruits from './Fruits.jsx';
export default function App()
{
  return(
    <div>
      <Suspense fallback={<div>Loading again...</div>}>
        <Fruits></Fruits>
      </Suspense>
    </div>
  );
}