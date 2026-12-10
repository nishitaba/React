export default function Fruits(){
    const fruits=['Mango','Pineapple','Strawberry'];
    return(
        <>
            <h2>Name Of The Fruits</h2>
            <ul>
                {
                    fruits.map((fruit,index)=>(
                        <li key={index}>{fruit}</li>
                    ))
                }
            </ul>
        </>
    );
}