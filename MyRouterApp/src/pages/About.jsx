import {useContext} from "react";
import { UserContext } from "../context/UserContext";

export default function About(){
    const {username} = useContext(UserContext);
    return (
        <div>
            <h2> About Us</h2>
            <h3>
                Welcome {username || "Guest"}!
            </h3>

            <p>
                This is a React Application developed
                using Context API and React Router.
            </p>
        </div>
    )
}