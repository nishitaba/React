function fetchFruitData()
{
    return new Promise((resolve)=>{
        setTimeout(()=>resolve(['Strawberry','Banana','Cherry']),2000);
    });
}

let fruitResource={
    data:null,
    read()
    {
        if(this.data != null) return this.data;
        throw fetchFruitData().then(result=>this.data=result);
    }
}

export default function Fruits()
{
    const fruits=fruitResource.read();
    return(
        <>
            <h2>Name of the fruits:</h2>
            <ul>
                {
                    fruits.map((fruit,index)=>
                    (
                        <li key={index}>{fruit} </li>
                    )   
                    )
                }
            </ul>
        </>
    );
}