import {useContext, useState} from "react";
import {UserContext} from "../context/UserContext";

export default function Radio(){
    const {username}= useContext (UserContext);
    const [color, setColor] = useState("white");

    return(
        <div className="radio-content" style={{backgroundColor:color}}>
            <h2>Radio Button Page</h2>
            <h3>Welcome {username || "Guest"}</h3>
            <h3>Select Backgrount Color: </h3>
            <label>
                <input type="radio" name="color" value="red" onChange={()=>setColor("red")}/>
                RED
            </label>
            <br/>
            <label>
                <input type="radio" name="color" value="green" onChange={()=>setColor("green")}/>
                Green
            </label>
            <br/>
            <label>
                <input type="radio" name="color" value="blue" onChange={()=>setColor("blue")}/>
                Blue
            </label>
        </div>
    )
}