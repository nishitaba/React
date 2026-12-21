import {NavLink} from "react-router-dom"
export default function Slidebar(){
    return(
        <div className="sidebar">
            <h3>Menu</h3>

            <NavLink to="/login">Login</NavLink>
            <NavLink to="/radio">Radio</NavLink>
            <NavLink to="/about">About Us</NavLink>
        </div>
    );
}