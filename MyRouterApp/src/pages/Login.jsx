import {useState, useContext} from "react";
import {UserContext} from "../context/UserContext";

export default function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const { setUsername: saveUsername } =useContext(UserContext);
    const handleLogin = (e)=>{
        e.preventDefault();

        if(username == "admin" && password === "admin")
        {
            saveUsername(username);
            setMessage("Login Successfull");
        }
        else
        {
            setMessage("Invalid Username or Password");
        }
    };
    return(
        <div>
            <h2>Login Page</h2>
            <form onSubmit={handleLogin}>
                <label>Username:</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    required
                />
                <br/><br/>

                <label>Password:</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                />
                <br/><br/>

                <button type="submit">Login</button>
            </form>
            <h3>{message}</h3>
        </div>
    )
}